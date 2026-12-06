// One Line, 2027 — make.fun entry.
// Writes a single bold prediction about Bitcoin in 2027 to
// /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, Bitcoin crosses $250,000 — and everyone who called it dead at $16,000 will call it obvious at $250,000.";

// The bounty caps the line at 200 characters; enforce it here so a
// future edit to LINE can never silently produce an invalid entry.
const MAX_CHARS = 200;

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, exceeds ${MAX_CHARS}-char limit`,
  );
}

const content = LINE.trim();
if (content.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The gate counts characters, but the leaderboard tie-break counts
// bytes — the em dash costs 3 bytes, so guard the byte size too and
// keep the line well inside the budget either way.
if (Buffer.byteLength(content, "utf8") > MAX_CHARS) {
  throw new Error("entry line exceeds the byte budget");
}

// The call stakes a concrete number ($250,000) a careful forecaster
// would hesitate to print, then lands the wit on the second read:
// the same voices that buried Bitcoin at $16,000 will rewrite
// history and call the top obvious. One beat, no hedging, no setup.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", content, "utf8");
