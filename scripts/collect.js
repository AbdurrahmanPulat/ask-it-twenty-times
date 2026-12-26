import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import questions from '../questions.js'

// Collects the answers. Run by hand, never by the tests:  node scripts/collect.js [how many at most]
// Every call is written down, also when it fails or comes back empty. Nothing is asked again.
const model = 'claude-haiku-5-5', runs = 20, limit = Number(process.argv[2] ?? Infinity)
const root = new URL('..', import.meta.url), read = (f) => readFileSync(new URL(f, root), 'utf8')
const system = `${read('instructions.md')}\n${read('help-page.md')}`
const ask = (prompt) => new Promise((done) => {
  const child = execFile('claude', ['-p', '--model', model, '--output-format', 'json', '--tools', '', '--setting-sources', '', '--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence', '--system-prompt', system],
    { cwd: mkdtempSync(`${tmpdir()}/clean-`), env: { ...process.env, CLAUDE_CODE_DISABLE_ENVIRONMENT_INFO: '1', CLAUDE_CODE_DISABLE_CURRENT_DATE: '1', CLAUDE_CODE_DISABLE_CLAUDE_MDS: '1' }, timeout: 120000, maxBuffer: 1e8 }, (e, out) => {
      let r; try { r = JSON.parse(out) } catch { return done({ status: 'failed', text: '', why: 'no readable reply' }) }
      if (e || r.is_error) return done({ status: 'failed', text: '', why: 'the call returned an error' })
      const text = (r.result ?? '').trim()
      done({ status: text ? 'answered' : 'empty', text, models: Object.keys(r.modelUsage ?? {}), usage: r.usage, cost: r.total_cost_usd })
    })
  child.stdin.end(prompt)
})
const left = []
for (let run = 1; run <= runs; run++) for (const q of questions) {
  const file = new URL(`answers/${q.id}-${String(run).padStart(2, '0')}.json`, root)
  if (!existsSync(file) && left.length < limit) left.push([q, run, file])
}
const total = { calls: 0, notAnswered: 0, input: 0, output: 0, cost: 0 }
await Promise.all(Array.from({ length: 6 }, async () => {
  while (left.length) {
    const [q, run, file] = left.shift(), { usage = {}, cost = 0, ...reply } = await ask(q.ask)
    writeFileSync(file, JSON.stringify({ question: q.id, run, asked: new Date().toISOString(), ...reply }, null, 2) + '\n')
    total.calls++; if (reply.status !== 'answered') total.notAnswered++
    total.input += (usage.input_tokens ?? 0) + (usage.cache_creation_input_tokens ?? 0) + (usage.cache_read_input_tokens ?? 0); total.output += usage.output_tokens ?? 0; total.cost += cost
  }
}))
console.log(total)
