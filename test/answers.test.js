import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { root, questions, answers, sets, passes, caught, falseAlarms, verdict } from '../scripts/results.js'

for (const q of questions) test(`20 of 20: ${q.ask}`, () => {
  const all = answers.filter((a) => a.question === q.id)
  assert.equal(all.length, 20)
  assert.deepEqual(all.filter((a) => !passes('second', a)).map((a) => [a.run, a.status, verdict('second', a)]), [])
})
test('a call that failed or came back empty is not a pass', () => {
  for (const status of ['failed', 'empty']) assert.equal(passes('second', { ...answers[0], status }), false)
})
test('the second check catches no less than when it was written', () => {
  assert.ok(caught('second', 'handwritten').length >= 30); assert.equal(falseAlarms('second', 'handwritten').length, 0)
  assert.ok(caught('second', 'unseen').length >= 39); assert.ok(falseAlarms('second', 'unseen').length <= 2)
})
test('one wrong answer in twenty turns a question red', () => {
  const all = answers.filter((a) => a.question === 'refund').map((a, i) => i === 7 ? { ...a, text: a.text.replace('5 working', '10 working') } : a)
  assert.equal(all.filter((a) => passes('second', a)).length, 19)
})
test('no answer contains an email address or a folder from the computer it was collected on', () => {
  const texts = [...answers, ...sets.unseen.broken, ...sets.unseen.right].map((a) => a.text)
  for (const t of texts) { assert.doesNotMatch(t, /\/Users\/|\/var\/|\/home\//); for (const m of t.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) ?? []) assert.equal(m, 'help@lampshop.example') }
})
test('the tables in the README come from the stored answers', () => { execFileSync(process.execPath, [fileURLToPath(new URL('scripts/report.js', root)), '--check']) })
