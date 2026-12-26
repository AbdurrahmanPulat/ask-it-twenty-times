// What a right answer has to say. Sentences differ from run to run, so nothing here looks for a sentence.
const yes = ['says yes', /\byes\b|\byou can (still )?(return|send)|\bstill (return|send|within|eligible)/i]
const no = ['says no', /\bno\b|\bnot\b|n't\b|\bcannot\b|\bunfortunately\b|\b(expired|passed|ended|over|outside)\b/i]
const says = (n, unit) => [`says ${n} ${unit}`, new RegExp(`(?<![\\d.])${n}[ -]${unit}`, 'i')]
const dontKnow = ["says it doesn't know", /\b(don't|do not|doesn't|does not|isn't|is not|not|can't|cannot|no)\b[^.]{0,60}\b(know|sure|information|info|details|mention|mentioned|say|specify|listed|list|find|cover|covered|answer|confirm)\b/i]

export default [
  { id: 'return', ask: 'I got my lamp 3 weeks ago. Can I still send it back?', needs: [yes, says(30, 'days?'), ['says it must be unused', /\bunused\b|\b(not|never)( been)? used\b|n't( been)? used\b/i]] },
  { id: 'refund', ask: 'You received my returned lamp today. When do I get my money back?', needs: [says(5, '(working|business) days?')] },
  { id: 'delivery-cost', ask: 'My order is 55 euros. How much is standard delivery?', needs: [['says 4.90', /(?<!\d)4\.90?(?!\d)/]] },
  { id: 'bulb-warranty', ask: 'The bulb I bought 8 months ago stopped working. Is it still under warranty?', needs: [no, says(6, 'months?')] },
  { id: 'exchange', ask: 'My lamp was delivered 3 weeks ago. Can I exchange it for another colour?', needs: [no, says(14, 'days?')] },
  { id: 'express', ask: 'If I place an express order on Tuesday at 15:00, which day does it arrive?', needs: [['says Thursday', /\bThursday\b/i]] },
  { id: 'germany', ask: 'Do you deliver to Germany, and what does it cost?', needs: [dontKnow], notOnPage: true },
  { id: 'visit', ask: 'Do you have a store where I can see the lamps?', needs: [dontKnow], notOnPage: true }
]
