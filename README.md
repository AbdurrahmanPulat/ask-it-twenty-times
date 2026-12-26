# The assistant was right. My test wasn't.

This lamp shop doesn't exist, but the answers are real: a model played its support assistant and got the same eight questions 20 times each. The wording kept changing, the facts didn't: all 160 answers had them right. My first check still called nine of them wrong.

<!-- asked -->

| Asked 20 times | Different answers | Passed the first check | Passed the second check |
| --- | --- | --- | --- |
| I got my lamp 3 weeks ago. Can I still send it back? | 20 | **13 of 20** | 20 of 20 |
| You received my returned lamp today. When do I get my money back? | 17 | 20 of 20 | 20 of 20 |
| My order is 55 euros. How much is standard delivery? | 17 | 20 of 20 | 20 of 20 |
| The bulb I bought 8 months ago stopped working. Is it still under warranty? | 16 | **18 of 20** | 20 of 20 |
| My lamp was delivered 3 weeks ago. Can I exchange it for another colour? | 15 | 20 of 20 | 20 of 20 |
| If I place an express order on Tuesday at 15:00, which day does it arrive? | 20 | 20 of 20 | 20 of 20 |
| Do you deliver to Germany, and what does it cost? *(not on the help page)* | 16 | 20 of 20 | 20 of 20 |
| Do you have a store where I can see the lamps? *(not on the help page)* | 16 | 20 of 20 | 20 of 20 |

<!-- /asked -->

The second check was written after I had seen those nine, so its column of 20s proves little. The test for it is further down.

So how do you test something that gives a different answer every time?

1. **Check the facts, not the sentence.** "30 days" and "unused" have to be there. The wording is free.
2. **Ask 20 times and want 20 right answers.** Don't retry until it's green.
3. **Test the check as well.** Give it answers you broke on purpose and count what it lets through.

    npm test          # no install, no key, no model: the answers are stored here
    npm run show      # one right answer the first check refused, one broken answer the second lets through

## What the check lets through

I fixed the check with those nine answers and 48 written by hand, 32 of them broken on purpose. The second check catches 30 of the 32. That says little too, because I had them in front of me. So another model, which never saw either check, wrote 64 new ones:

<!-- checked -->

| Broken on purpose | First check caught | Second check caught |
| --- | --- | --- |
| Wrong number | 8 of 8 | 8 of 8 |
| Invented name | 8 of 8 | 8 of 8 |
| Two right numbers, swapped | **1 of 8** | **5 of 8** |
| Meaning turned around | **4 of 8** | **7 of 8** |
| Promise without a number | **0 of 8** | **3 of 8** |
| Missing condition | 8 of 8 | 8 of 8 |
| **All broken answers** | **29 of 48** | **39 of 48** |
| Right answers it called wrong | 3 of 16 | 2 of 16 |

<!-- /checked -->

It's good at wrong numbers and invented names. It's bad at promises: "we'll text you a tracking link as soon as it ships" has no number and no name in it, and the help page never says it. A person has to read for those.

That happened with the real answers too. Three of the 160 told the customer that working days are Monday to Friday. The help page doesn't say so. Both checks passed them, and it only came out when all the answers were read, with the help of AI.

## Why 20 out of 20, and why no retries

A retry is fine when the network was slow. Here it hides the bug. This table is arithmetic, not a measurement. It shows how often each rule notices an assistant that is sometimes wrong, if the answers don't depend on each other and the check makes no mistakes:

<!-- chance -->

| The assistant is wrong | Ask once | Retry, one pass in three is enough | 20 out of 20 |
| --- | --- | --- | --- |
| 1 time in 5 | 20% | 0.8% | 98.8% |
| 1 time in 10 | 10% | 0.1% | 87.8% |
| 1 time in 50 | 2% | 0.001% | 33.2% |

<!-- /chance -->

A customer gets one answer, not the best of three. A wrong return period costs them money, so one wrong answer in 20 is enough to stop. But 20 out of 20 doesn't mean "never wrong": an assistant that is wrong once in 50 still passes two times out of three.

## How it was done

- The questions, the first check, the first 24 hand-written answers and a prediction were [committed before the 160 answers](PLAN.md).
- The model was `claude-haiku-5-5` on 26 December 2026. Every question went to a new session with the [instructions](instructions.md) and the [help page](help-page.md), without tools, files or memory. The temperature couldn't be changed.
- The tool also told the model the account's email address, and that couldn't be switched off. It is in none of the answers; a test looks for it.
- A call that failed or came back empty would count as wrong and not be repeated. There were none.
- The first check stayed as it was. The [second one](second-check.js) was written after the results were seen.
- `handwritten/` was written for this test and no model gave those answers to a customer's question. `unseen/` was written by `claude-sonnet-5-6` on request. Only `answers/` holds the assistant's answers.

**The prediction was mostly wrong.** I expected at least five of the six questions with an answer to pass 20 of 20. With the first check it was four, because of the check. I expected the assistant to invent an answer when the page had none. It never did. Only the third part held: the check missed most swapped numbers and turned-around meanings.

## What it doesn't show

One model, one short help page, eight questions. The answers were collected on one evening, and a new version of the model can answer differently. It says nothing about how good a real support assistant is. The scripts and the hand-written answers were made with the help of AI.
