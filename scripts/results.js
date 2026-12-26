import { readFileSync, readdirSync } from 'node:fs'
import questions from '../questions.js'
import { check as first } from '../check.js'
import { check as second } from '../second-check.js'
import * as set1 from '../handwritten/first-set.js'
import * as set2 from '../handwritten/second-set.js'

// Everything the report and the tests need, read from the stored files. Nothing here asks a model.
export const root = new URL('..', import.meta.url)
const read = (f) => readFileSync(new URL(f, root), 'utf8')
export const answers = readdirSync(new URL('answers/', root)).sort().map((f) => JSON.parse(read(`answers/${f}`)))
const replies = ['unseen/reply-1.txt', 'unseen/reply-2.txt'].map(read).map((s) => JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)))
export const sets = {
  handwritten: { broken: [...set1.broken, ...set2.broken], right: [...set1.right, ...set2.right] },
  unseen: { broken: replies.flatMap((r) => r.broken), right: replies.flatMap((r) => r.right) }
}
export const checks = { first, second }
const byId = Object.fromEntries(questions.map((q) => [q.id, q]))
export const verdict = (which, a) => checks[which](byId[a.question], a.text)
export const passes = (which, a) => a.status === 'answered' && verdict(which, a).ok
export const caught = (which, set, kind) => sets[set].broken.filter((a) => (!kind || a.kind === kind) && !verdict(which, a).ok)
export const falseAlarms = (which, set) => sets[set].right.filter((a) => !verdict(which, a).ok)
export const kinds = [...new Set(set1.broken.map((b) => b.kind))]
export { questions }
