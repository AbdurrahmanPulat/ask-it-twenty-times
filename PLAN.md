# Plan, written before the 160 answers were collected

**Question.** How do you test something that gives a different answer every time?

**What is asked.** An assistant for an online lamp shop that doesn't exist gets [eight questions](questions.js), each one 20 times. Six can be answered from the [help page](help-page.md). Two can't, and the right answer is "I don't know".

**One model, chosen in advance:** `claude-haiku-5-5`. Every answer comes from a new session with no tools, no files and no memory. The temperature can't be changed in the tool used here, so it is whatever the tool sets. The tool also tells the model the email address of the account, and that can't be switched off. The answers are searched for it.

**Five answers were collected first** to see what the setup costs and what the model is told. It was also told the folder, the operating system and the date, so that was switched off. Those five are in [`setup-check/`](setup-check) and don't count. The rules, the questions and the check are the same as before them.

**A question passes** when 20 of 20 answers are right. An answer is right when it says the facts it must say and contains no number, address or name that isn't on the help page or in the question.

**A call that fails or comes back empty** is written down and counts as an answer that isn't right. It isn't asked again.

**The check is tested too,** with [24 made-up answers](made-up/first-set.js): 16 broken and 8 right ones in unusual words. If the check changes after the results are seen, the numbers of the first version stay in the README.

*Changed later: this plan and the first commits called those answers "hand-written". They were made up with the help of AI, so the name was wrong.*

**Prediction.**
- At least five of the six questions with an answer get 20 of 20.
- At least one of the two questions without an answer doesn't.
- The check misses swapped numbers and turned-around meanings.
