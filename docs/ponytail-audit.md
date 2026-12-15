# Ponytail audit: whole repo

> `/ponytail-audit`, 2026-12-15. Report only. Fixes 1, 3, 5 and 6 were applied afterward. Fix 2 is a marked shortcut.

**What this repo does:** it ranks six US stablecoin accounts by a sourced buying signal and gives each seller a brief and a recommended action. A Next.js page reads `data/accounts.csv` at build time and shows it as a table. The `docs/` folder holds the GTM playbook outputs (ICP, signals, scores, sequences, engine design). Assumed load: one reviewer or a few sellers viewing a static page.

## Must fix

1. **Browser tab says "Americas"** (`app/layout.tsx:5`)
   - **What this is:** the page title the Director sees in the browser tab.
   - **Problem:** the play is now US-only (Phase 1), but the title still says Americas.
   - **Fix:** change the title to "US Tier 1". One line.
   - **If we skip it:** the first thing a reviewer sees contradicts the README.

## Should fix

2. **Signal ages are frozen at Dec 15** (`data/accounts.csv`, `signal_age_days`)
   - **What this is:** the "N days old" figure shown on every row.
   - **Problem:** it's stored, not calculated. Agora and Bastion pass 90 days on Dec 17, but the table will keep showing 88.
   - **Fix:** recalculate on each Signal Scanner re-scan. Marked as a `shortcut:` in `lib/accounts.ts`. Calculating it live would mean dynamic rendering, which this static page doesn't need yet.
   - **If we skip it:** a seller could work a signal that has expired.

3. **Rows point to sequence files that don't exist** (`data/accounts.csv`, `sequence`)
   - **What this is:** the sequence a seller opens for each account.
   - **Problem:** `new-chain-launch`, `federal-charter`, `corridor-go-live` and `platform-go-live` have no files yet. Only `stablecoin-reserve-change` exists.
   - **Fix:** point those rows to their Day 1 email in `emails.md` until the full sequences are written.
   - **If we skip it:** a seller clicks through and finds nothing.

4. **Tier thresholds are written in three places** (`docs/agents/signal-engine/config.yaml`, `lib/accounts.test.mjs`, `README.md`)
   - **What this is:** the HOT, WARM and COLD cutoffs: 17, 13 and 9.
   - **Problem:** changing one doesn't change the others.
   - **Fix:** when the engine is built, have the test read `config.yaml`. Until then the config is a design document only.
   - **If we skip it:** after a weight review, the scores and the test disagree.

## Nice to have

5. **Leftover scaffold comment** (`next.config.ts:4`). `/* config options here */` says nothing. Delete it.
6. **`AGENTS.md` line about the Ponytail repo itself.** It doesn't apply here. Delete it.

**Update (rebuild):** #2 is now handled by `npm run rescan` plus the weekly Action. #3 is fixed: all five sequences exist. #4 is fixed: thresholds live in `lib/engine.ts`, and the config points to it.

**Verdict:** healthy for a take-home. Fix 1 first.
**Lean:** −2 lines possible, 0 dependencies. The app is 3 files plus 1 data loader, and it adds no dependencies beyond the Next scaffold.
**Not checked:** the copied skill folders under `.claude/` (third-party, used as shipped), and rendering in a real browser.
