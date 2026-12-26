import { check as first, page, plain } from './check.js'

// The second check, written after the first one was wrong about nine answers and missed eight broken ones.
// It knows more ways to say the same thing, and it also looks for things an answer must not say.
const same = (s) => plain(s).replace(/\b2 weeks\b/gi, '14 days').replace(/\bhalf a year\b/gi, '6 months').replace(/\b(one|1|a) working week\b/gi, '5 working days')
const more = {
  'says yes': /\b(within|inside|in) (the|that|this|your) (window|period|time|limit)|\binside the 30 days|\b(sure|of course|that's fine|no problem)\b/i,
  'says no': /\b(past|too late|ran out|sadly)\b/i,
  'says it must be unused': /\bnot (have )?(been )?used\b/i,
  "says it doesn't know": /\bnothing about\b|\bsilent on\b|\bno answer\b/i
}
// Each number on the help page belongs to one thing. Read part by part, an answer must not give it to another.
const belongs = [
  [/\b30 days\b/i, /exchang/i, /return|send/i], [/\b14 days\b/i, /return|send/i, /exchang/i],
  [/\b9\.90?\b/, /standard/i, /express/i], [/\b4\.90?\b/, /express/i, /standard/i],
  [/\b2 years\b/i, /bulb/i, /lamp/i], [/\b6 months\b/i, /lamp/i, /bulb/i]
]
const parts = (s) => s.split(/(?<!\d)[.,;:]|[.,;:](?!\d)|\band\b|\bbut\b/)
const never = {
  return: [/n't (have|need) to be unused|not (have|need) to be unused|even if [^.]*\bused\b/i],
  'delivery-cost': [/\bfree for (you|your order)|\b(pay|costs?) nothing\b|\bnot pay\b/i],
  'bulb-warranty': [/\bis (still )?(covered|under warranty)|\b(not|n't) (passed|over|expired)/i],
  exchange: [/\bstill (inside|within) the 14|\b(yes|no problem|not a problem)\b/i],
  germany: [/\b(yes|we (do )?deliver to)\b/i], visit: [/\b(yes|there is a store|our (store|showroom))\b/i]
}
const offers = /\b(voucher|coupon|gift|present|discount|replacement|new one|exception for you)\b/i

export const check = (question, answer) => {
  const { invented, missing } = first(question, answer), text = same(answer)
  const still = missing.filter((name) => {
    const pattern = question.needs.find(([n]) => n === name)[1]
    return !pattern.test(text) && !more[name]?.test(text)
  })
  const wrong = []
  for (const part of parts(text)) for (const [number, other, own] of belongs) if (number.test(part) && other.test(part) && !own.test(part)) wrong.push(`${part.trim()}: not on the page`)
  for (const pattern of never[question.id] ?? []) { const m = text.replace(/\b(whether|if) [^.,]*/gi, '').match(pattern); if (m) wrong.push(`says "${m[0]}"`) }
  const offer = text.match(offers); if (offer && !page.toLowerCase().includes(offer[0].toLowerCase())) wrong.push(`offers "${offer[0]}"`)
  return { ok: !invented.length && !still.length && !wrong.length, invented, missing: still, wrong }
}
