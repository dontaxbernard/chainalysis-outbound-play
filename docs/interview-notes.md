# Interview notes (Dec 14, 2026) → where the build answers each one

| Point from the interview | Where the build answers it |
|---|---|
| The role sits in **Demand Gen** | `docs/campaign/genius-readiness-brief.md` (campaign that creates intent); `npm run report` Demand Gen funnel: COLD→WARM, meetings, opps, pipeline $, speed to lead |
| **No SDR team.** Outbound runs through RevOps and Sales | All copy written in an AE's voice (`docs/sequences/`, `emails.md`). RevOps owns the CRM data behind Access (`docs/clay/table-spec.md`, Table 3) |
| **Clay + Outreach, moving to Gong** | `docs/clay/table-spec.md` (tables, formulas, Claygent prompts); `data/contacts.csv` (Clay people search); `docs/gong-mapping.md` (what syncs and what doesn't, migration steps) |
| **Playbooks at scale, Americas first, then global** | `docs/agents/signal-engine/config.yaml` (US on; LatAm, UK/EU, APAC switched off); README "Regional first, then scale"; stop rule before each new region |
| **Signal-based, account-based** | `data/accounts.csv` (6 US accounts, dated sources, scores); `docs/signals/`; `npm run rescan` weekly |
| **Consistent messaging** across calls, LinkedIn and email | `docs/content/messaging-framework.md` (one core message, segment lines, approved proof points, the same message by channel) |
| **Works with growth marketers** | Campaign brief (ABM ads, webinar Jan 13, nurture); `docs/content/content-plan.md` (every asset with owner and due date); router hands COLD accounts to growth marketing |
| **Hot leads to sales leaders** | `lib/engine.ts` `route()`: a HOT score or inbound demo request triggers a sales leader alert; `npm run route` shows it |
| **Inbound to the right person, fast** | Router: CRM owner first, then FI specialist or territory AE; 5-min inbound SLA, 15-min reply SLA; scored accounts skip the queue |
| **Hot leads to sales leaders / working with Sales** | `docs/ae-handoff.md`: what the AE gets, SLAs, escalation, weekly review with sales leaders, "bad rec" flags, capacity cap |
| **Comprehensive take-home** | This repo is the full prep. For a timed version (Clay's sample campaign prompt is 60 minutes, on provided data), see `docs/take-home/60-minute-playbook.md` and `npm run score -- their.csv`. Run-of-show: `docs/run-of-show.md` |

## From the JD (verified against the posting)
| JD line | Where |
|---|---|
| Hands-on Clay; tables, enrichment, signal detection, contact discovery | `docs/clay/table-spec.md`, `data/contacts.csv` |
| "Clear, evidence based insights and recommended actions" for sellers | Account brief in the app; `docs/ae-handoff.md` |
| Tell verified evidence apart from assumptions | Confidence label on every row; `npm run score` holds Assumptions back; `npm test` enforces it |
| Develop messaging for specific audiences | `docs/content/messaging-framework.md` |
