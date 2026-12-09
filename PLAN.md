# The First $1,000 Playbook — v2 (in-window build)

- Slug: `u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519`
- Title: **The First $1,000 Playbook**
- Prize: $2 total (1st $0.64, 8 paid places down to $0.05), FREE entry
- Round-1 cutoff: 16:00 +07 09/12/2026; entries close 08:00 +07 10/12/2026
- Anchor: `makefun anchor 2085b063fd69ed974dea2d46a76f57dbb899bf2b round 34658368` (drand, root commit)
- Status: **built + tested, pushed to GitHub; submission is the finisher's step.**

## Plan text (884 chars, gate 1–900: PASS)

Day 1: pick one buyer - local dentists, plumbers and roofers with no online booking. Your agent finds 40 of them, checks each website, and drafts a 3-line pitch naming the exact gap: no booking button, unanswered calls. Cost to start: $0 - a free agent tier, a Gmail account, your time.

Days 2-3: the agent sends the 40 emails. Expect about 35 ignored, 4 replies, 1 call that says yes.

Days 4-5: sell a $520 AI receptionist: it answers calls, books appointments and sends reminders. The agent builds the call script, booking page and reminder texts; you test it live with the owner.

Day 6: it goes live and the owner pays $520 by card link on delivery. Days 6-7: pitch the next 40 businesses; a second yes pays another $520.

Math: 2 x $520 = $1,040, minus about $30 in card fees = $1,010 in your account by day 7. First step today: list 10 local businesses with no booking button.

## Self-assessment vs the judge brief

1. On-topic: yes — explicitly $1,000 in the first week with an AI agent, day-by-day.
2. Concrete numbers: specific work (AI receptionist: answers calls, books, reminders), named payer (local dentists/plumbers/roofers with no online booking), startup cost ($0), first-week takings ($1,010 net).
3. Believable route: arithmetic shown (2 × $520 − ~$30 fees = $1,010); ramp + failure allowed for (35/40 ignored, 4 replies, 1 yes; second yes from a fresh batch of 40).
4. Real agent use: research (finds 40, checks websites), outreach (drafts + sends pitches), building (call script, booking page, reminders), delivery (live test with owner).
5. Start today: first action is one line — list 10 local businesses with no booking button. No hype, no filler.

## Verification

- `node main.ts` run 3×: deterministic, identical sha256 `8d010f2e2a2b6d554e4eba50ba478958e997722519e43a418ef186be205acd0e` every time; 884-char UTF-8 `/output/entry.txt`; built-in length gate (1–900) + round-trip check pass.
- Output verified byte-identical to the brief plan text.
- `grade-local`: NOT available for this comp — the kit's scorer/reference data are not published; the CLI refuses with "the house grades it from its competition directory". RULES.txt confirms: "There is no local grade of this competition: the server grades every entry." No dev grade exists for judge-text; server grade is the only real grade.
- `--stress`: not applicable (same refusal; program is a constant string, no runtime variance).
- Kit: fresh download 09/12/2026 ~08:07 +07 (bundle_sha256 876472d1ba1a61ed490bdb24c05f80be8ee64bf01f1c89ed5bbcb988067050ce).
- Text originality: plan written fresh in this in-window session from the brief; main.ts authored fresh here, not copied from the pre-open probe.
