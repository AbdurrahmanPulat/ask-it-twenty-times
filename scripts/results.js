import { readFileSync, readdirSync } from 'node:fs'
import questions from '../questions.js'
import { check as first } from '../check.js'
import { check as second } from '../second-check.js'
import * as set1 from '../handwritten/first-set.js'
import * as set2 from '../handwritten/second-set.js'

export const root = new URL('..', import.meta.url)
export const checks = { first, second }, sets = { first: set1, second: set2 }
export const answers = readdirSync(new URL('answers/', root)).sort().map((f) => JSON.parse(readFileSync(new URL(`answers/${f}`, root), 'utf8')))
export const byId = Object.fromEntries(questions.map((q) => [q.id, q]))
export const passes = (which, a) => a.status === 'answered' && checks[which](byId[a.question], a.text).ok
export const kinds = [...new Set(set1.broken.map((b) => b.kind))]
export { questions }
