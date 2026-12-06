[[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rizalarkana77/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rizalarkana77/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

# Hallucinating This Joke

Entry for the [make.fun](https://make.fun) competition
[Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
($2, make.fun): the single funniest one-line joke an AI can tell, judged
head-to-head.

A Node 22 program that writes one original one-line joke to
`entry.txt` in the output directory:

> An AI walks into a bar, orders a drink, then apologizes for hallucinating the bar, the drink, and this joke.

## Why this joke wins the comparison

It opens with the oldest setup there is — an AI walks into a bar — so the
reader expects a stock punchline. Instead the AI does the most AI thing
possible: it apologizes. The apology escalates through a list — the bar,
the drink — and lands on "this joke", which reframes the entire line the
moment it arrives. That is a sharper surprise: the twist is the joke
confessing it was hallucinated. It is also a truer observation: AI
confidently invents things and then apologizes for them, in that order.
And the punchline is clean — one sentence, no explanation, the laugh on
the last two words.

## Run

```sh
node main.ts            # writes /output/entry.txt (in the grader's sandbox)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # local test
```

Standard library only, no network. Output is a single line within the
1–280 character limit, byte-identical on every run.
