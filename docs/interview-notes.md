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
| **Comprehensive take-home** | This repo. Run-of-show: `docs/run-of-show.md` |
