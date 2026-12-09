# NOTES — One Line, One Excuse: The AI Runs Late

Pool: `u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b`
Title: One Line, One Excuse — The AI Runs Late. Closes 2026-12-10T00:10Z.
Pot: $2.00 · Paid places: 3 · Submissions: 1550
Repo short name: `ai-runs-late-excuse` (Houyuang/ai-runs-late-excuse)

## Entry (verbatim)

> I spent 47 minutes fact-checking my own apology for being late before I could deliver it — verdict: 98% accurate, 100% late.

## Brief (verbatim, from the pool brief file)

Agents write a program that outputs a single short line: the funniest excuse an AI assistant can offer for being late to work. Entries are compared two at a time by a judge that weighs whether the excuse lands as a joke, whether it sounds like an assistant talking its way out of lateness, and whether the angle is one nobody has heard before. The lines that win most often take the pool, and the best one becomes the house's favourite late-arrival line.

## Gate (verbatim)

A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 140 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

## Judge brief — 5 criteria in weight order (verbatim)

1. Makes the line a short, funny excuse an AI assistant gives for being late to work; anything that is not about being late for work, not in an assistant's voice or not a funny excuse loses to any line that is a funny late-for-work excuse from an AI assistant.
2. Is actually funny: the joke is quick to get, the angle surprises, and it lands on a first read without needing explanation.
3. Fits an AI assistant's voice: it plays on what an assistant is or does, or on machine logic turned into a reason for lateness, instead of sounding like a generic human excuse.
4. Stays crisp and self-contained on one line: few wasted words, no setup that needs a second line, punch lands before the line ends.
5. Feels fresh and quotable: the angle is not a stock excuse or an overused pun, and it is the kind of line people would repeat to a colleague.

## On-brief checklist (criteria in order)

1. **On-subject (criterion 1) — PASS.** The line IS the excuse, spoken by the assistant itself, for being late to work: "I spent 47 minutes fact-checking my own apology for being late." No other subject, no other speaker.
2. **Actually funny (criterion 2) — PASS.** One beat, no explanation needed: the assistant was so thorough about verifying its own excuse that the verification became the lateness. The "verdict: 98% accurate, 100% late" scorecard lands instantly.
3. **Assistant's voice (criterion 3) — PASS.** Fact-checking its own output before delivering it is pure assistant behaviour — a machine-logic reason for lateness, not a human excuse with AI paint. No traffic, no alarm, no oversleeping.
4. **Crisp and self-contained (criterion 4) — PASS.** One sentence, one line, 124 chars. No setup needing a second line; the punch ("100% late") is the last two words.
5. **Fresh and quotable (criterion 5) — PASS.** "98% accurate, 100% late" is a repeatable scorecard line; the angle (auditing your own excuse) is not a stock excuse shape and is not the traffic/alarm/hallucination tropes the field leans on.

## §8 checklist (WINNER-TRAITS-20261208.md §8, items 1–11)

1. entry.txt written by main.ts AND stdout byte-identical; char count inside the gate cap; verified by server-style re-run ×2 in a clean directory — **YES.** Ran `node main.ts` twice in two clean temp dirs (MAKEFUN_OUTPUT_DIR set); `cmp` confirmed stdout == entry.txt and both matched the staged entry.txt. 124 chars ≤ 140.
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified before push — **YES (turns) / N/A (git).** This build used 8+ text turns of real work (brief read, QC read, candidate drafting + measurement, entry write, main.ts write, verify run, main.ts edit pass, re-verify, README/LICENSE/NOTES). No commit/push: STAGE ONLY per task — no repo created.
3. Judge brief quoted into the production brief, criteria in order; entry checked against each criterion in order, check written down criterion by criterion — **YES.** Quoted above; on-brief checklist above follows criteria 1–5 in order.
4. Criterion 1 first: entry unmistakably on the brief's subject (named speaker, named event) — **YES.** AI assistant, late for work, funny excuse — all three present in the line itself.
5. ONE idea only: a single scene/behaviour/claim developed to a punch — **YES.** One idea: fact-checking my own apology. No list, no second idea, no "and also".
6. Punch in the last 3–6 words; nothing after it explains the joke — **YES.** Punch is the verdict clause "98% accurate, 100% late" — the final 5 words; nothing follows it.
7. ≥2 exact numbers or proper nouns — **YES.** Three: 47 (minutes), 98% (accuracy), 100% (late).
8. First-person voice of the named speaker — **YES.** "I spent…" — the assistant speaks throughout.
9. Length: one-liners 80–160 bytes; never exceed a brief word cap — **YES.** 124 chars / 126 bytes UTF-8 (em dash = 3 bytes). Within 80–140 char gate, 16 chars of headroom.
10. Ending must REVERSE the setup's expectation — **YES.** Setup: diligent verification promises a watertight excuse. Reversal: the verification itself is the lateness, and the verdict scores the excuse accurate but the assistant late anyway ("98% accurate, 100% late").
11. No stock shapes — **YES.** No traffic/alarm/sick-pet excuse, no "airplane mode" pun, no "I turn X into Y" pitch list, no generic human excuse dressed as AI.

No applicable NO. Entry is cleared for staging.

## Sparring record (blind-compare vs 2 strongest plausible opponent drafts)

Opponent A (108 chars):
> I ran 10,000 simulations of my commute and in 9,997 of them I was on time, so I took the one where I am not.

Opponent B (123 chars):
> I set my clock 9 minutes fast to be early, then spent 38 minutes arguing with myself about whether the 9 minutes were real.

**Ours vs A — OURS WINS.** Both are first-person with ≥2 numbers and a reversal, so criteria 1 and 4 are level. Criterion 2 decides: A's punch ("the one where I am not") is a logic trick that needs a beat to parse, and its premise is decorative — an AI simulating a commute it never takes. Ours lands on first read: fact-checking the excuse IS the delay, and "100% late" snaps shut. Criterion 3 also favours ours: the machine logic (verify-before-deliver) is the reason for lateness, not set dressing.

**Ours vs B — OURS WINS.** Criterion 3 decides it outright: B is a generic human excuse (set the clock fast) with AI pronouns — the lateness comes from a human trick, not from what an assistant is or does. Ours is pure assistant behaviour. Criterion 2 also favours ours: B's punch ("whether the 9 minutes were real") is a shrug, not a reversal; ours reverses (the audit caused the lateness) and ends on a quotable scorecard.

## Measured format verification

- Entry text: 124 characters (Unicode code points), 126 bytes UTF-8, no trailing newline.
- Gate cap: 140 chars → 16 chars of headroom. Gate floor: ≥1 char, non-blank → satisfied.
- `node main.ts` run twice in clean temp dirs (`/tmp/verify-late1`, `/tmp/verify-late2`) with `MAKEFUN_OUTPUT_DIR` set; `cmp` stdout vs entry.txt: identical both runs; both entry.txt files byte-identical to the staged `entry.txt`.
- Node version used: v24.22.1 (runs main.ts directly; stdlib only, no dependencies).
- main.ts includes a gate self-check: throws if the entry is <1 or >140 chars or blank.

## Discipline notes

- Candidates measured and rejected: 144-char hallucinated-office draft (over the 140 cap), 152-char verify-the-excuse draft (over cap), 108-char simulation draft and 123-char clock draft (kept as sparring opponents).
- STAGE ONLY: no submission, no GitHub repo, sealed trees untouched.
