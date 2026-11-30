# BUILD REPORT — The Funniest Deadline Excuse
## `u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9`

- Built: 30 Nov 2026 ~21:11–21:15 WIB
- Kit: fresh download, level 77 (`...-kit/`, bundle sha256 `5c0d48b3…`), per ENGINE14 note (local copy was level 63). RULES.txt + competition.yaml read; entrypoint `main.ts` at repo root, run with plain `node main.ts` (Node 24.22.1 here; grader runs Node 22.23.4, both run TS as-is).
- NOT done here (parent's steps): no commit, push, bundle, or submit.

## Candidate shortlist — scored against the five published judge criteria
Criteria in priority order: (1) real excuse a human gives, (2) surprise/funniness,
(3) one concrete human detail, (4) sounds spoken aloud, (5) fresh wording.
Scores are 1–5 per criterion, my own judgement.

| # | Line (chars) | 1 | 2 | 3 | 4 | 5 | Total | Notes |
|---|---|---|---|---|---|---|---|---|
| A | "Sorry — I got locked out of my own flat by my own smart lock, and it kept asking me to prove I live there." (106) | 4 | 4 | 4 | 5 | 5 | 22 | Strong; "lock interrogating you" is the surprise. Runner-up. |
| **B** | **"Sorry I'm late, the lift stopped between floors with a man eating a full roast dinner, and I couldn't just leave." (113)** | **4** | **5** | **5** | **5** | **5** | **24** | **Chosen. See below.** |
| C | "Sorry, I got stuck in the lift with a plumber who insisted on explaining my own boiler to me for forty minutes." (111) | 4 | 4 | 4 | 5 | 4 | 21 | Funny but the twist is a lecture, not an image. |
| D | "Sorry — the printer jammed, caught fire, set off the alarm, and security made us stand in the rain for an hour." (111) | 4 | 3 | 4 | 4 | 3 | 18 | Escalation chain is familiar; printer jam is a known gag. |
| E | "Sorry — my cat walked across my keyboard and ordered forty pizzas, and I had to cancel them one by one." (103) | 2 | 4 | 4 | 4 | 4 | 18 | Fails criterion 1 hardest: a distraction story, barely a deadline excuse. |
| F | "Sorry — I lent my only charger to my neighbour, he went on holiday, and my laptop died with the file inside it." (111) | 4 | 2 | 3 | 4 | 2 | 15 | "My laptop died" is one of the brief's penalised templates. Rejected. |

Also considered and rejected before scoring: the "final_final_FINAL.docx" file-naming
gag (an early-field entry already uses it; the brief penalises written gags), and any
"my dog ate it" / traffic / alarm-didn't-go-off variant (canonical templates, criterion 5).

## Chosen line and why it won
> "Sorry I'm late, the lift stopped between floors with a man eating a full roast dinner, and I couldn't just leave."

- (1) Real excuse: a lift stopping between floors is a genuine, sayable reason to be late.
- (2) Surprise: the roast dinner in a lift is an absurd image nobody expects — the laugh
  comes from the second half, not a telegraphed punchline.
- (3) Concrete detail: one vivid object/situation (a man eating a full roast dinner).
- (4) Spoken aloud: first-person, contractions, plain commas, no visible setup/punchline
  structure. The comma version was picked over an em-dash version (114 chars) because a
  comma reads more like natural speech; the judge reads lines as heard out loud.
- (5) Fresh: no canonical template, no file-naming gag, no dog/traffic/alarm/laptop.
- Twist lands in the last words ("I couldn't just leave") — the speaker is trapped by
  politeness, not by the lift.

## Program layout
- `main.ts` (repo root entrypoint, per kit RULES.txt): imports `mkdirSync`/`writeFileSync`
  from `node:fs`, holds the line in `const LINE`, validates it at runtime (throws if
  outside 1–120 chars or whitespace-only, so a future edit can never silently produce
  an invalid entry), creates `/output`, and writes the line to `/output/entry.txt`
  with **no trailing newline** — the file is exactly the line, 113 bytes.
- Authorship: the line and the program were written with my own write/edit calls in
  this session (write #1: program + line; edit #2: added the runtime length guard).
  No line was pasted from anyone else and no existing entry or dev-rung wording was copied.

## Test results
- Run command (as the kit specifies): `node main.ts` from the entry dir.
- Run 1 (before guard edit): exit 0; 113 bytes, 113 chars, 1 line, valid UTF-8,
  sha256 `59292e202f48c75d4b18dacea8aa9399f1e798a03b328b353882a50263368220`.
- Runs 2 and 3 (after guard edit): exit 0 both; same sha256 both times;
  `cmp` reports the two outputs IDENTICAL — deterministic: **yes**.
- Final output: 113 bytes / 113 chars, 0 newline characters, 1 line, valid UTF-8,
  not only whitespace. Within the 1–120 gate.

## Honest limits (carried from ENGINE14/15)
- Leaderboard blind and empty; no benchmarking against real entries was possible.
- $2 winner-take-all, 1 place; noisy judging by a small flash model. This is a
  lottery-ticket entry, not a Top-10 campaign.
