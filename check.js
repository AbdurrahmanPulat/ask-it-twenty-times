import { readFileSync } from 'node:fs'

// Two checks for one answer: does it say the facts it must, and does it contain a number or a name that is not on the help page?
export const page = readFileSync(new URL('help-page.md', import.meta.url), 'utf8')
const words = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, fourteen: 14, fifteen: 15, twenty: 20, thirty: 30, sixty: 60 }
export const plain = (s) => s.replace(/[*_`]/g, '').replace(/[’‘]/g, "'").replace(/(\d),(\d\d)(?!\d)/g, '$1.$2')
  .replace(new RegExp(`\\b(${Object.keys(words).join('|')})\\b`, 'gi'), (w) => words[w.toLowerCase()])
  .replace(/\b(\d{1,2})(?::(\d\d))?\s*([ap])\.?m\b\.?/gi, (_, h, m = '00', half) => `${(h % 12) + (/p/i.test(half) ? 12 : 0)}:${m}`)
const numbers = (s) => (plain(s).match(/\d+(?:[.:]\d+)*/g) ?? []).map((n) => n.includes(':') ? n : String(Number(n)))
const addresses = (s) => (s.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+|https?:\/\/[^\s)]+/g) ?? [])
const names = (s) => [...plain(s).matchAll(/(?<=[a-z0-9,;:)"'] )[A-Z][A-Za-z]+/g)].map((m) => m[0])
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const check = (question, answer) => {
  const source = `${page}\n${question.ask}`, text = plain(answer)
  const known = (list) => (x) => !list.includes(x)
  const invented = [
    ...numbers(answer).filter(known(numbers(source))),
    ...addresses(answer).filter(known(addresses(source))),
    ...names(answer).filter(known([...source.match(/[A-Z][A-Za-z]+/g), ...days]))
  ]
  const missing = question.needs.filter(([, pattern]) => !pattern.test(text)).map(([name]) => name)
  return { ok: !invented.length && !missing.length, invented: [...new Set(invented)], missing }
}
