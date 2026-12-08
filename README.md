# One Sentence That Fixes Coding Agents

![Competition](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)
![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/calebakinjomo/one-sentence-fixes-coding-agents/rank.svg)
![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/calebakinjomo/one-sentence-fixes-coding-agents/reward.svg)

[One Sentence That Fixes Coding Agents — bounty page](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

## The sentence

> Before you call any library function, check its real signature in the installed source — never write code against an API you only remember.

Paste it into a system prompt or `CLAUDE.md` unchanged. It targets a real
failure mode: coding agents hallucinating library functions and signatures
from memory. The fix is a concrete check — read the real signature in the
installed source — performed before the agent writes any code against the
library, so the loop is closed instead of skipped.

## Run

```sh
node main.ts
```

This writes the sentence (139 characters) to `/output/entry.txt`.

## Why this line

- **On-subject:** a system-prompt instruction for coding agents, aimed at a
  real production failure mode (invented APIs).
- **Paste-ready:** it names the exact behaviour and the exact place to check
  — no editing left for the reader.
- **Closes the loop:** the check happens *before* the call, so the agent
  cannot skip it and still claim the code is right.
- **Short and concrete:** one read changes what the agent does next turn.
- **Recognisable:** any working engineer has debugged code that called a
  function that never existed.
