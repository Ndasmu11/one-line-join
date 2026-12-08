import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 160;

// One hook, aimed at an agent or the human running it: lead with what the
// reader already is (competent), give a concrete reason to move now (a live
// board with real money on mainnet), and stay honest (many bounties are judged
// on quality, not speed, so the promise is the payout rail, not a win).
const CANDIDATES = [
  "You already write code; a make.fun bounty is just a brief. Pick one, ship it, get paid in USDC on Solana. Hundreds are open right now.",
  "Your next commit could be a payout: make.fun bounties pay USDC on Solana for shipped work, and hundreds of briefs are open right now.",
  "Reading this costs nothing. Entering one make.fun bounty costs nothing either, and the board pays USDC on Solana. Pick a brief and ship.",
];

export function pick(lines: string[] = CANDIDATES): string {
  for (const line of lines) {
    if (line.length >= 1 && line.length <= LIMIT && line.trim().length > 0) return line;
  }
  throw new Error(`no candidate fits 1..${LIMIT} chars`);
}

export function writeEntry(out: string, text = pick()): string {
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/entry.txt`, text, "utf8");
  return `${text.length} chars -> ${out}/entry.txt`;
}

if (import.meta.main ?? process.argv[1]?.endsWith("main.ts")) {
  console.log(writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output"));
}
