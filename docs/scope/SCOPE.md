# What is left: World Builder redesign and the racing story's faults
Only for whoever works on it; the game loads nothing from here. One line per section; each has a file of its own. Read this, your section, and "Where it stands".
Branch `claude/charming-davinci-nsjmwy`. Never push to main or another branch.

| # | Section | Status | Commit |
|---|---|---|---|
| 1 | [Fresh eyes on the Builder](1-builder-fresh-eyes.md) | done, own grade 8 / 8 / 8 | `4d58104a` and the next one |
| 2 | [Fresh eyes on the racing faults](2-racing-fresh-eyes.md) | done | `39212a49` |
| 3 | [Safari's engine and Firefox, the changed parts](3-engines.md) | done, only old failures | `39212a49` |
| 4 | [Join and report](4-join-and-report.md) | joined on the New Year's version `a4982ce3`, build 134; last tests running. The menu joins next, then Worlds 16 to 20, then one full test | |
| 5 | [Not in this round](5-later.md) | parked: Shad wants the game finished, no new ideas (2026-12-29) | |

## Where it stands (2026-12-29)
- Live: build 132, `14595549` (racing story, Inspector 8.5). Next onto main: New Year's (branch new-years-eve, build 133). Ours takes the next free number after that.
- Work so far: `d9d6cf14`. Builder front door + the seven racing faults. Chrome: the Builder, title, Last Lap and Kart tests pass, unit 514/514. Not yet: Firefox, Safari's engine, the whole suite.
- What was built and why: docs/BUILDER.md "The front door", docs/THE-LAST-LAP.md last part.

## Rules for every section
- Quality first. Own strict grade of 8 from pictures, then the Inspector (never told our grade; an outside session; reported to Shad, not messaged). Under 8: find the ONE biggest cause. After 4 real tries: park and show.
- His saved levels all open and play. Nothing open today is taken away. Weak phones lose show, never game. Own art, no emoji on buttons, no copied characters. Before chapter 4 nobody says who the Dust Devil is. The repository is public: no private facts, no secrets.
- Never skip or weaken a test to get green. Scripts write to a file; read only failures and the last lines.
- Tools: `PLAYWRIGHT_BROWSERS_PATH=/root/pwb KVM_PORT=<own port> npx playwright test <specs> --project=desktop-chromium --trace off` in `app/`. Unit: `npx vitest run`, types: `npx tsc --noEmit`. No `playwright install`.
- Finish: update the table, commit (with the attribution lines the session gives), push.
- From 2026-12-29 on, the usage rules: small jobs in the main session; no helper waits over 4 minutes (it hands back the command and what a pass looks like); batch; long output to a file; test what changed, the full run once for the version that goes live; the report for the Inspector ends with "ready to judge": name, what it is, where, exact version, and no scores.
- Section 4 is done by the main session, no helper.
