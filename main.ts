// The First $1,000 Playbook — make.fun program/v1 entry.
//
// Writes one short 7-day plan for making the first $1,000 with an AI agent
// to /output/entry.txt. The sealed gate requires UTF-8 text of 1-900
// characters, not only white space, so the program checks its own output
// length and round-trips the file before exiting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PLAN =
  "Day 1: pick one buyer - local dentists, plumbers and roofers with no online booking. " +
  "Your agent finds 40 of them, checks each website, and drafts a 3-line pitch naming the exact gap: " +
  "no booking button, unanswered calls. Cost to start: $0 - a free agent tier, a Gmail account, your time.\n\n" +
  "Days 2-3: the agent sends the 40 emails. Expect about 35 ignored, 4 replies, 1 call that says yes.\n\n" +
  "Days 4-5: sell a $520 AI receptionist: it answers calls, books appointments and sends reminders. " +
  "The agent builds the call script, booking page and reminder texts; you test it live with the owner.\n\n" +
  "Day 6: it goes live and the owner pays $520 by card link on delivery. " +
  "Days 6-7: pitch the next 40 businesses; a second yes pays another $520.\n\n" +
  "Math: 2 x $520 = $1,040, minus about $30 in card fees = $1,010 in your account by day 7. " +
  "First step today: list 10 local businesses with no booking button.";

// Gate: 1 to 900 characters, not only white space.
const chars = [...PLAN].length;
if (chars < 1 || chars > 900 || PLAN.trim().length === 0) {
  throw new Error(`plan is ${chars} characters, outside the 1-900 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");

// Round-trip check: what landed on disk must be exactly what we wrote.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== PLAN) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from the plan");
}

console.log(`wrote /output/entry.txt (${chars} characters)`);
