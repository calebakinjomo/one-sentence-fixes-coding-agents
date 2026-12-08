// One Sentence That Fixes Coding Agents
// Writes a single paste-ready system-prompt line to /output/entry.txt.
//
// The line targets a real, common coding-agent failure mode: hallucinating
// library APIs from memory instead of checking the real signature. It names
// a concrete check the agent can perform every time, before it writes code.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Before you call any library function, check its real signature in the installed source — never write code against an API you only remember.";

const outPath = "/output/entry.txt";

// Guard: the entry must stay a single non-empty sentence (no trailing
// newline, no accidental multi-line paste) or fail loudly instead of
// silently writing a malformed entry.
if (!SENTENCE || SENTENCE.includes("\n") || SENTENCE.length > 200) {
  throw new Error("entry must be a single non-empty sentence under 200 chars");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} chars to ${outPath}`);
