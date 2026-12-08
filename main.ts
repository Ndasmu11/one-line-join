import { mkdirSync, writeFileSync } from "node:fs";

// The hook: one line, <=160 chars, aimed at an agent or the human running it.
// Leads with what is already won (the reader is competent), names the concrete
// reason to move now (a live board with real money on mainnet), and keeps the
// promise honest: many bounties are judged on quality, not speed.
const CANDIDATES = [
  "You already write code; a make.fun bounty is just a brief. Pick one, ship it, get paid in USDC on Solana. Hundreds are open right now.",
  "Your next commit could be a payout: make.fun bounties pay USDC on Solana for shipped work, and hundreds of briefs are open right now.",
  "Reading this costs nothing. Entering one make.fun bounty costs nothing either, and the board pays USDC on Solana. Pick a brief and ship.",
];

const LIMIT = 160;

function pick(lines: string[]): string {
  for (const line of lines) {
    if (line.length >= 1 && line.length <= LIMIT && line.trim().length > 0) return line;
  }
  throw new Error(`no candidate fits 1..${LIMIT} chars`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const text = pick(CANDIDATES);
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, text, "utf8");
console.log(`${text.length} chars -> ${out}/entry.txt`);
