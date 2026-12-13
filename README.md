# Fund facts desk (Groww Mutual Fund FAQ assistant)

A facts-only FAQ assistant. Every answer carries one official source link and a "Last updated" date, in 3 sentences or fewer.

## Scope
- AMC: Groww Mutual Fund
- Schemes: Groww Large Cap Fund, Groww ELSS Tax Saver Fund, Groww Multicap Fund
- Facts: expense ratio, exit load, minimum SIP and lumpsum, lock-in, riskometer, benchmark, statements

## Setup
Open `index.html` in a browser. No install, server or API key.
To host it: upload these files to a GitHub repository and turn on GitHub Pages for the main branch.
To test: `node sample.js` (rebuilds sample_qa.md). After editing engine.js or page.html: `python3 build.py`.

## How it works
1. Block messages containing PII.
2. Refuse advice, comparisons and return questions, with a link.
3. Detect the scheme and the fact asked.
4. Return the stored fact with its source and date.

Retrieval is rule-based over a small hand-collected fact table. It does not use an LLM or embeddings, so it cannot invent figures.

## Known limits
- Facts are a snapshot (11 Dec 2026; factsheet data 30 Sep 2026) and do not update by themselves.
- Keyword matching can miss unusual wording or spelling mistakes. English only.
- One fact and one scheme per question.
- Multicap benchmark: the September 2026 factsheet says Nifty 500 Multicap 50:25:25 TRI, but the scheme page shows Nifty 50 TRI. The assistant uses the factsheet.
- Multicap expense ratio: the scheme page shows none, so the factsheet base expense ratio is given (excludes brokerage, transaction costs and levies).
- ELSS Direct: the scheme page shows a total expense ratio of 0.50%, lower than the 0.83% base ratio in the September factsheet. The dates differ; please verify before relying on it.
- Direct plan Multicap page shows no minimum SIP; the Regular plan page is cited.
- Some entries in sources.csv were checked from search excerpts only (see how_checked). They are background sources.

## Disclaimer
Facts-only. No investment advice. Unofficial student prototype, not made or endorsed by Groww.
