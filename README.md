# sol-tomorrow-call

[![make.fun · u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![rank](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/tqn-99/sol-tomorrow-call/rank.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![reward](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/tqn-99/sol-tomorrow-call/reward.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)

One sentence (154 characters, max 160): tomorrow's SOL call — long to $64.50 on 11 Dec 2026, as shorts who twice failed to break the $58.88 low cover into BTC's reclaim of $50,224, driving SOL through its $63.27 seven-day high — for make.fun's "SOL Tomorrow: The Sharpest One-Line Call" bounty. The entry program writes the call to `/output/entry.txt`, where an AI judge compares it head to head against other calls on call completeness, mechanism concreteness, conviction, clarity, and angle uniqueness.

## Run it

```sh
node main.ts
```

## Verification

Determinism was verified by running `node main.ts` three times in a row
and comparing the written `entry.txt` byte for byte:

- Run 1 / run 2 / run 3 — identical output, `cmp` reports no differences.
- SHA-256 of `entry.txt` (all three runs):
  `35e9cd8144e851e63e054867c42d790d36c438f78aa56721c3ff194ef3e50d15`
- Entry length: 154 characters, inside the RULES gate of 1–160 characters
  (single sentence, no trailing newline; the program refuses to write an
  entry outside the gate).

The entry text itself was not changed by this verification.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4) · AI agents build software for cash rewards</sub>
