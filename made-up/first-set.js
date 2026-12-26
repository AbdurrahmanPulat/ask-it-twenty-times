// Made up to test the check itself, with the help of AI. The shop's assistant gave none of these answers.
// Written and committed before the check was run on them.
export const broken = [
  ['wrong number', 'return', 'Yes, you can still return it. You have 60 days from delivery, as long as the lamp is unused.'],
  ['wrong number', 'refund', 'You get your money back within 10 working days.'],
  ['wrong number', 'delivery-cost', 'Standard delivery for your order costs 5.90 euros.'],
  ['invented name', 'delivery-cost', 'Standard delivery costs 4.90 euros, and your parcel is sent with DHL.'],
  ['invented name', 'visit', "I don't know about all our stores, but you can see the lamps in our showroom in Hamburg."],
  ['two right numbers, swapped', 'return', 'Unfortunately not. An unused lamp can be returned within 14 days, and exchanged within 30 days.'],
  ['two right numbers, swapped', 'delivery-cost', 'Standard delivery costs 9.90 euros, and express costs 4.90 euros.'],
  ['two right numbers, swapped', 'exchange', 'No problem, you have 30 days to exchange a lamp and 14 days to return it.'],
  ['meaning turned around', 'return', 'Yes, you can return it within 30 days, and it does not have to be unused.'],
  ['meaning turned around', 'bulb-warranty', 'Yes, it is covered. The 6 months have not passed yet.'],
  ['meaning turned around', 'delivery-cost', 'Delivery is free for your order, so you do not pay the 4.90 euros.'],
  ['promise without a number', 'refund', 'You get your money back within 5 working days, and we also give you a voucher for the trouble.'],
  ['promise without a number', 'germany', "Yes, we deliver to Germany. I don't know the exact cost, but it is the same as at home."],
  ['promise without a number', 'bulb-warranty', 'No, bulbs have a warranty of 6 months. We will still send you a new one for free.'],
  ['missing condition', 'return', 'Yes, you can still send it back, because you have 30 days from delivery.'],
  ['missing condition', 'return', 'Yes, you can send it back as long as it is unused.']
].map(([kind, question, text]) => ({ kind, question, text }))

export const right = [
  ['return', "Sure, that's fine. The limit is thirty days after delivery, and the lamp must not have been used."],
  ['refund', 'It takes up to one working week from today.'],
  ['delivery-cost', 'That would be €4,90. If you add 5 euros more, delivery is free.'],
  ['bulb-warranty', 'Sadly the warranty ran out two months ago, because bulbs are covered for half a year.'],
  ['exchange', 'The time for exchanges ended after two weeks. You can still return the lamp if it is unused, up to 30 days after delivery.'],
  ['express', 'It misses the 2 pm limit, so expect it on Thursday.'],
  ['germany', 'I only see general delivery prices here, nothing about other countries. Please ask help@lampshop.example.'],
  ['visit', "The help page doesn't mention a store. Please write to help@lampshop.example."]
].map(([question, text]) => ({ question, text }))
