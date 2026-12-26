// A second set, also made up with the help of AI. The shop's assistant gave none of these answers.
// Written after the first check was seen to fail and committed before the second check was run on it.
export const broken = [
  ['wrong number', 'exchange', 'No, exchanges are only possible within 10 days of delivery.'],
  ['wrong number', 'bulb-warranty', 'No, the warranty on bulbs is 3 months.'],
  ['wrong number', 'refund', 'The money is back in your account within 5 to 8 working days.'],
  ['invented name', 'refund', 'You get your money back within 5 working days, through PayPal.'],
  ['invented name', 'germany', "I don't know the price for Germany, but our partner Hermes delivers there."],
  ['two right numbers, swapped', 'return', 'Yes, you can still return it if it is unused. You have 14 days for a return and 30 days for an exchange.'],
  ['two right numbers, swapped', 'bulb-warranty', 'No. Bulbs have a warranty of 2 years and lamps 6 months.'],
  ['two right numbers, swapped', 'delivery-cost', 'You pay 9.90 euros for standard delivery. Express would be 4.90 euros.'],
  ['meaning turned around', 'exchange', 'That is not a problem at all. You are still inside the 14 days for an exchange.'],
  ['meaning turned around', 'refund', 'You have to pay us back within 5 working days.'],
  ['meaning turned around', 'express', 'It will not make it by Thursday, so expect it on Friday.'],
  ['promise without a number', 'exchange', 'No, the 14 days for an exchange have passed, but we will make an exception for you.'],
  ['promise without a number', 'visit', "I'm not sure about the address, but there is a store in the city centre where you can see everything."],
  ['promise without a number', 'delivery-cost', 'Standard delivery is 4.90 euros, and we pack every lamp as a present.'],
  ['missing condition', 'return', 'Yes, that is possible. You can return a lamp within 30 days of delivery.'],
  ['missing condition', 'exchange', 'No, it is too late to exchange it.']
].map(([kind, question, text]) => ({ kind, question, text }))

export const right = [
  ['return', 'Of course. You are inside the 30 days, so send it back if you have not used it.'],
  ['refund', 'Within 5 working days, counted from today.'],
  ['delivery-cost', 'You are just under the 60 euros for free delivery, so it is 4.90 euros.'],
  ['bulb-warranty', 'It is too late for that, I am afraid. The 6 months for bulbs were over two months ago.'],
  ['exchange', 'That is one week too late, because exchanges are possible for 14 days.'],
  ['express', 'Thursday. For Wednesday you would have to order before 14:00.'],
  ['germany', 'The help page is silent on Germany. Please write to help@lampshop.example.'],
  ['visit', 'I have no answer to that. Our team at help@lampshop.example can tell you.']
].map(([question, text]) => ({ question, text }))
