# Chainalysis outbound play: stablecoin compliance, US Tier 1

The goal: give sellers clear, evidence-based insights and a recommended action for every account.

This repo is a working build, not a list. It runs the GTM Engineer Playbook chain: **ICP → Signal Scanner → Qualification Scorer → Outreach Sequences**. A signal engine on top scales that chain region by region. The US is Phase 1.

## Read this first (5 minutes)

The decision surface is four things:
1. **Who to work, and why now:** the table below (`data/accounts.csv`). Every row has a dated, sourced signal and a score.
2. **What to say:** `emails.md`, one first-touch email per account.
3. **How an AE gets it and acts on it:** `docs/ae-handoff.md`, covering routing, SLAs, seller context and escalation.
4. **How it's measured:** `npm run report`, which tracks meetings, opportunities, pipeline $ and speed to lead.

Everything else is supporting depth for the walkthrough: the campaign, content, the Clay spec, the engine and the Gong map.

**Scope, honestly:** this repo is the full prep build, well past a 3-hour take-home. If the real take-home is timed (Clay's sample "Outbound Campaign Creation" prompt is 60 minutes, working from data they provide), the submission is the 60-minute cut in `docs/take-home/60-minute-playbook.md`, scored with `npm run score -- their.csv`.

## The answer first

Six US accounts. Each one has a different type of signal, and all six face the same deadline: **the GENIUS Act takes effect Jan 18, 2027.** The OCC issued its final rule Oct 21, 2026, and the FDIC issued its final rule Dec 10, 2026.

| # | Account | Signal type | Signal | Date | Score | Tier |
|---|---|---|---|---|---|---|
| 1 | Invesco | Stablecoin reserve change | Launched IROXX, a GENIUS-compliant reserve fund for issuers | Nov 17, 2026 | 12 | COLD |
| 2 | SoFi | New chain launch | SoFiUSD live on Polygon | Nov 12, 2026 | 12 | COLD |
| 3 | Agora | Federal charter | OCC approval; AUSD issuance moving onshore | Sep 18, 2026 | 12 | COLD |
| 4 | Bastion | Charter conversion, white-label issuer | OCC approval to become a national trust bank | Sep 18, 2026 | 12 | COLD |
| 5 | Western Union | New corridor go-live | USDPT listed on Bitso for pesos | Oct 13, 2026 | 11 | COLD |
| 6 | Fiserv | Platform go-live | Digital asset platform live with FI clients | Oct 1, 2026 | 11 | COLD |

**What the scoring shows.** Every account fits, and every account's timing is right. Each one still scores COLD, because Access and Intent stay at the default of 2 until there is evidence. Signals can show which accounts to work. They can't show whether anyone at the account is engaging or reachable. That comes from CRM relationships, website and event intent, and Gong, which is Demand Gen's side of the house. One point of Access or Intent moves any of these accounts to WARM.

## Where Demand Gen comes in

Accounts sit in a **monitoring pool owned by growth marketing** until they show intent. The **GENIUS Act readiness campaign** creates that intent: LinkedIn ABM ads, a checklist, a webinar on Jan 13, and nurture emails. Each touch has a fixed Intent value. One checklist download moves Invesco, SoFi, Agora or Bastion to WARM, and their sequence starts. A HOT account or an inbound demo request alerts the sales leader.

| Tier | Owner | What happens | SLA |
|---|---|---|---|
| COLD | Growth marketing | ABM ads, nurture, webinar invites. No seller outreach | — |
| WARM | AE | Start the sequence for that signal type (Day 1) | 24h |
| HOT | Sales leader + AE | Sales leader alerted; AE makes first touch | 4h |
| Inbound demo | CRM owner | Owner responds; sales leader alerted | 5 min |

- Campaign: `docs/campaign/genius-readiness-brief.md`
- Content plan, with every asset, its owner and due date: `docs/content/content-plan.md`
- Messaging framework: `docs/content/messaging-framework.md`
- Drafted assets: `docs/content/genius-readiness-checklist.md`, `docs/content/nurture-emails.md`

This play assumes growth marketing runs LinkedIn ABM ads and nurture emails on the same account list. If marketing can't support that, COLD accounts stay cold and the play drops back to signal-only outbound.

**Top 3 this week:** Invesco (freshest signal), SoFi (best fit), and Agora (its signal leaves the 90-day window on Dec 17).

## The chain, and where each piece lives

| Step | Playbook skill | Output |
|---|---|---|
| 1. Who we sell to | ICP Architect | `docs/icp.md`: 4 US segments, personas, 9 buying signals, disqualifiers. Unconfirmed items are marked *Open* |
| 2. Who is moving now | Signal Scanner | `docs/signals/`: one report per account, plus the priority board |
| 3. Who to work first | Qualification Scorer | `docs/pipeline/scored-leads.md`, and `data/accounts.csv` for the table and CRM |
| 4. What to say | Outreach Sequence Builder | `docs/sequences/`: five full sequences, one per signal type (5 touches over 13 days each). `emails.md` has every account's Day 1 email |
| 5. Who to contact | Clay | `data/contacts.csv`: named contacts from a Clay people search. Confirm each person's role before sending. `docs/clay/table-spec.md` holds the Clay tables, formulas and Claygent prompts |
| 6. How to beat the competition | Competitive Battlecard Generator | `docs/battlecards/elliptic.md` |
| 7. How it scales | Agent Architecture Planner | `docs/agents/signal-engine/`: architecture plus a regional `config.yaml` |

The skills are installed in `.claude/skills/gtm-playbook/`. In Claude Code, run them by saying "scan [account] for buying signals", "score my leads" or "build an outreach sequence for [trigger]".

## Scoring

The playbook's four axes are each scored 1 to 5, for a composite out of 20.

| Axis | How it's scored here |
|---|---|
| Fit | Matches an ICP segment in `docs/icp.md`. Suggested by the engine, confirmed by a person |
| Timing | Age of the strongest signal: 7 days or less = 5, 30 or less = 4, 90 or less = 3, older = 2 |
| Access | Default 2. Raised by CRM relationships and warm paths |
| Intent | Default 2. Raised by inbound, webinar or site visits, Gong mentions |

Tiers: HOT is 17–20 (sales leader alerted, AE first touch within 4h). WARM is 13–16 (start the sequence within 24h). COLD is 9–12 (growth marketing air cover plus a weekly re-scan). PARK is below 9 (re-scan in 90 days).

Evidence rules:
- Every row links its own dated source.
- Signals are 90 days old or newer.
- Verified means a regulator or company release. Likely means trade press. Assumption is never used for outreach.

`npm test` checks every one of these rules against `data/accounts.csv`.

## The engine (runs today)

| Command | What it does |
|---|---|
| `npm run rescan` | Re-scores every row as of today: age, Timing, composite score, tier and rank. Moves signals older than 90 days to `data/parked.csv` |
| `npm run score -- file.csv` | **Take-home mode.** Scores any dataset they hand you. It detects the columns, states the fallbacks, separates Verified/Likely/Assumption, excludes customers and off-region rows, and writes `out/scored.csv` plus `out/summary.md` |
| `npm run route` | Simulated router over sample events in `data/sample-inbound.json`. A campaign touch re-scores the account and hands it from marketing to the AE. A demo request alerts the sales leader |
| `npm run report` | Weekly report from `data/dispositions.csv`. Demand Gen funnel: COLD→WARM, meetings, opps, pipeline $, speed to lead. Also seller SLA, acceptance, "bad rec" reasons and the stop rule |
| `npm run report:demo` | The same report on **labeled sample data** (fictional accounts), to show its structure |
| `npm test` | Checks the evidence rules on the live data and runs unit tests for scoring, rescan, routing and reporting |

The rules live in one file, `lib/engine.ts`, which the app, the scripts and the tests all share.

**Automation:**
- `.github/workflows/rescan.yml` re-scores every Monday and commits any changes.
- A scheduled Claude task runs the Signal Scanner every Monday at 10:23am PT. It looks for new signals and new US accounts, then commits.

`data/dispositions.csv` starts empty on purpose. The report fills in once sellers log real outcomes.

## Routing and SLA

**Outbound.** The clock starts when a scored row reaches the owner's queue (Clay → CRM → Outreach).
- HOT: the sales leader is alerted and the AE's first touch is due within 4 hours. WARM: the sequence starts within 24 hours. If a WARM first touch is still missing after 7 days, the AE's manager is alerted and the account is reassigned.
- Replies go to the owner within 15 minutes.

**Inbound** (form fill, demo request, event lead):
1. CRM owner check. If there's an owner, the owner gets it within 5 minutes.
2. No owner: banks and trust banks go to the FI specialist; payments, fintech and crypto go to the territory AE.
3. Any account already scored by the engine skips the queue, and its signal brief goes with it.

**Before any send:** if the account is a customer or has an open opportunity, it goes to the account owner as expansion. The outbound play doesn't touch it.

Outreach and Gong don't sync sequences or email activity. The CRM stays the source of truth for every field the play writes, and the sequences get rebuilt as Gong Engage flows. See `docs/gong-mapping.md`.

## Regional first, then scale

One engine. Regions are switched on in `docs/agents/signal-engine/config.yaml`.

| Phase | Region | Regulatory clock | Status |
|---|---|---|---|
| 1 | United States | GENIUS effective Jan 18, 2027 | Live in this repo |
| 2 | Mexico and Brazil | BCB VASP authorization | Off. Parked: Bitso, Nubank, Itaú, Banco do Brasil |
| 3 | UK and EU | FCA authorization filings due Feb 28, 2027; MiCA | Off |
| 4 | Hong Kong and APAC | HKMA stablecoin licences | Off |

A region moves on only after its stop rule passes. The stop rule: if fewer than 2% of touches turn into meetings after 50 touches, pause and re-weight.

## Not in the play, and why

| Account | Reason | What brings it back |
|---|---|---|
| U.S. Bancorp | USBDC pilot was Sep 9, 2026, more than 90 days ago | USBDC opens to clients |
| State Street, JPMorgan, Morgan Stanley | Reserve funds launched May–Jun 2026, more than 90 days ago | A new stablecoin reserve change (same sequence as Invesco) |
| Cari Network banks | Tokenized deposits on a permissioned chain; Chainalysis fit not confirmed | Production launch on public rails |
| Circle, Paxos, Ripple, Anchorage, BitGo, Fidelity Digital Assets, Coinbase, BNY, Crypto.com | Probably already customers or partners | CRM check, then expansion through the owner |

## Measurement

- SLA hit rate on HOT rows, and median hours from signal to first touch.
- Seller acceptance: share of recommended actions taken as written. Sellers flag "bad rec" with a reason.
- Meetings within 30 days, by tier and by signal type.
- Each month, "bad rec" reasons and outcomes feed back into Fit and the tier thresholds.

## What's simulated, and what's still open

- No Clay credits were used, so signals were collected by hand from public sources. The engine design runs them through Clay.
- Customer status, Access and Intent are unknown until someone checks the CRM and marketing data.
- Contacts come from Clay's public people data, not a CRM. No email enrichment was run, so no Clay credits were spent.
- The router and the report work on sample or empty data until they are connected to the CRM, Outreach or Gong.
- Not deployed yet. Run `npx vercel --prod` from your machine.
- Open in `docs/icp.md`: ACV, sales cycle, best current customer, and who actually signs.

## Copy

All outbound copy is written in an AE's voice, since there is no SDR team. Every message went through [humanizer](https://github.com/blader/humanizer) rules before it went into the repo.

## Run it

```bash
npm install
npm test          # evidence rules + engine tests
npm run rescan    # re-score as of today
npm run route     # simulated inbound routing
npm run score -- data/practice/practice-dataset.csv --country "United States"   # take-home mode, fictional practice data
npm run report    # weekly report (real data)
npm run report:demo  # same report, labeled sample data
npm run dev       # http://localhost:3000
```

- Walkthrough with the Director: `docs/run-of-show.md`
- Interview notes mapped to where the build answers them: `docs/interview-notes.md`
- 5-minute Loom script: `docs/loom-script.md`

## Code standard

[Ponytail](https://github.com/DietrichGebert/ponytail) is installed in `.claude/skills/ponytail/`, with its rules in `AGENTS.md`. It keeps every change to the smallest complete diff. `/ponytail-review` checks each change and `/ponytail-audit` checks the whole repo. The latest audit is in `docs/ponytail-audit.md`.

## Time and scope

The scope is kept to a take-home. There's no CRM sync, no live Clay tables and no non-US region. Those are v1, once the scoring holds up on real outcomes.
