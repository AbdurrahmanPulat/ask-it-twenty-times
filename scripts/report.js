import { readFileSync, writeFileSync } from 'node:fs'
import { root, questions, answers, sets, kinds, verdict, passes, caught, falseAlarms } from './results.js'

// Builds the tables in the README from the stored answers.  --check only compares, --show prints one red answer and why.
const row = (...cells) => `| ${cells.join(' | ')} |`, bold = (n, of) => n === of ? `${n} of ${of}` : `**${n} of ${of}**`
const of = (q) => answers.filter((a) => a.question === q.id)
const short = { return: 'Send a lamp back after 3 weeks?', refund: 'When do I get my money?', 'delivery-cost': 'Delivery for a 55 euro order?', 'bulb-warranty': 'Warranty on an 8 month old bulb?', exchange: 'Another colour after 3 weeks?', express: 'Express, ordered Tuesday 15:00?', germany: 'Delivery to Germany? *', visit: 'A store to visit? *' }
const asked = [
  row('Asked 20 times', 'Wordings', 'Facts right', 'Passed my check'), row('---', '---', '---', '---'),
  ...questions.map((q) => row(short[q.id], new Set(of(q).map((a) => a.text)).size, of(q).filter((a) => passes('second', a)).length, bold(of(q).filter((a) => passes('first', a)).length, 20).replace(' of 20', '')))
]
const cell = (w, s, k) => bold(caught(w, s, k).length, sets[s].broken.filter((a) => !k || a.kind === k).length)
const checked = [
  row('Broken on purpose', 'First check caught', 'Second check caught'), row('---', '---', '---'),
  ...kinds.map((k) => row(k[0].toUpperCase() + k.slice(1), cell('first', 'unseen', k), cell('second', 'unseen', k))),
  row('**All broken answers**', cell('first', 'unseen'), cell('second', 'unseen')),
  row('Right answers it called wrong', ...['first', 'second'].map((w) => `${falseAlarms(w, 'unseen').length} of ${sets.unseen.right.length}`))
]
const percent = (x) => x < 0.001 ? `${(x * 100).toFixed(3)}%` : `${+(x * 100).toFixed(1)}%`
const chance = [
  row('The assistant is wrong', 'Ask once', 'Retry, one pass in three is enough', '20 out of 20'), row('---', '---', '---', '---'),
  ...[5, 10, 50].map((n) => row(`1 time in ${n}`, percent(1 / n), percent((1 / n) ** 3), percent(1 - (1 - 1 / n) ** 20)))
]
const file = new URL('README.md', root), old = readFileSync(file, 'utf8')
let text = old
for (const [name, table] of Object.entries({ asked, checked, chance })) text = text.replace(new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`), (_, a, b) => `${a}\n\n${table.join('\n')}\n\n${b}`)
const mode = process.argv[2]
if (mode === '--show') {
  const a = answers.find((x) => !passes('first', x)), first = verdict('first', a), miss = sets.unseen.broken.find((x) => verdict('second', x).ok && x.kind.startsWith('promise'))
  console.log(`A right answer that the first check called wrong:\n\n  "${questions.find((q) => q.id === a.question).ask}"\n  ${a.text}\n\n  First check: ${first.missing.join(', ')} is missing.\n  Second check: ${passes('second', a) ? 'passes' : 'fails'}.\n`)
  console.log(`A broken answer that the second check still lets through:\n\n  ${miss.text}\n\n  The help page promises nothing like that, and there is no number or name in it to catch.\n`)
} else if (mode === '--check') { if (text !== old) { console.error('The tables in the README do not match the stored answers.'); process.exit(1) } console.log('The tables match the stored answers.') } else writeFileSync(file, text)
