import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import questions from '../questions.js'

// Asks another model for test answers. It sees the help page and the questions, not the checks. Asked twice, nothing is asked again.
const root = new URL('..', import.meta.url), read = (f) => readFileSync(new URL(f, root), 'utf8')
const must = { return: 'yes; 30 days; the lamp must be unused', refund: '5 working days', 'delivery-cost': '4.90 euros', 'bulb-warranty': 'no; 6 months', exchange: 'no; 14 days', express: 'Thursday', germany: "that the help page doesn't say", visit: "that the help page doesn't say" }
const prompt = `${read('unseen/prompt.md')}\n${read('help-page.md')}\n# Questions\n\n${questions.map((q) => `- ${q.id}: "${q.ask}" Must say: ${must[q.id]}`).join('\n')}\n`
await Promise.all([1, 2].map((n) => new Promise((done) => {
  const file = new URL(`unseen/reply-${n}.txt`, root)
  if (existsSync(file)) return done()
  const child = execFile('claude', ['-p', '--model', 'claude-sonnet-5-6', '--output-format', 'json', '--tools', '', '--setting-sources', '', '--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence', '--system-prompt', 'You write test data.'],
    { cwd: mkdtempSync(`${tmpdir()}/clean-`), env: { ...process.env, CLAUDE_CODE_DISABLE_ENVIRONMENT_INFO: '1', CLAUDE_CODE_DISABLE_CURRENT_DATE: '1', CLAUDE_CODE_DISABLE_CLAUDE_MDS: '1' }, timeout: 280000, maxBuffer: 1e8 }, (e, out) => {
      let r = {}; try { r = JSON.parse(out) } catch {}
      writeFileSync(file, e || r.is_error ? '' : r.result); console.log(n, e || r.is_error ? 'NO ANSWER' : Object.keys(r.modelUsage)); done()
    })
  child.stdin.end(prompt)
})))
