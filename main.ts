// The First $1,000 Playbook — make.fun program/v1 entry.
//
// Writes one short 7-day plan for making the first $1,000 with an AI agent
// to /output/entry.txt. The sealed gate requires UTF-8 text of 1-900
// characters, not only white space, so the program checks its own output
// length and round-trips the file before exiting.
//
// Revision (v3): the plan is no longer one long concatenated literal. Each
// day-block is a named section constant and the plan is composed by joining
// them in order, so a future edit touches one day at a time and the order
// of the week is visible at a glance. The composed text is byte-identical
// to the original plan.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One section per step of the week, in chronological order.
const SECTION_DAY_1 =
  "Day 1: pick one buyer - local dentists, plumbers and roofers with no online booking. " +
  "Your agent finds 40 of them, checks each website, and drafts a 3-line pitch naming the exact gap: " +
  "no booking button, unanswered calls. Cost to start: $0 - a free agent tier, a Gmail account, your time.";

const SECTION_DAYS_2_3 =
  "Days 2-3: the agent sends the 40 emails. Expect about 35 ignored, 4 replies, 1 call that says yes.";

const SECTION_DAYS_4_5 =
  "Days 4-5: sell a $520 AI receptionist: it answers calls, books appointments and sends reminders. " +
  "The agent builds the call script, booking page and reminder texts; you test it live with the owner.";

const SECTION_DAY_6_7 =
  "Day 6: it goes live and the owner pays $520 by card link on delivery. " +
  "Days 6-7: pitch the next 40 businesses; a second yes pays another $520.";

const SECTION_MATH =
  "Math: 2 x $520 = $1,040, minus about $30 in card fees = $1,010 in your account by day 7. " +
  "First step today: list 10 local businesses with no booking button.";

// The week in order: buyer, outreach, sale, delivery + repeat, maths.
const SECTIONS = [
  SECTION_DAY_1,
  SECTION_DAYS_2_3,
  SECTION_DAYS_4_5,
  SECTION_DAY_6_7,
  SECTION_MATH,
];

const PLAN = SECTIONS.join("\n\n");

// Strengthened gate: every day-block must be present and non-blank, and
// the plan must close with its call to action — a dropped or empty section
// fails here instead of silently shipping a shorter plan.
if (SECTIONS.length !== 5) {
  throw new Error(`expected 5 plan sections, found ${SECTIONS.length}`);
}
for (const [index, section] of SECTIONS.entries()) {
  if (section.trim().length === 0) {
    throw new Error(`plan section ${index + 1} is empty`);
  }
}
if (!PLAN.endsWith("list 10 local businesses with no booking button.")) {
  throw new Error("plan does not end with the expected first step");
}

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
