# Signal Engine: Architecture

> Agent Architecture Planner. The deterministic layer runs today: `lib/engine.ts`, `scripts/` and the weekly GitHub Action. The judgment layer runs as the scheduled Claude Signal Scanner. The Clay tables are specified in `docs/clay/table-spec.md`.

## What it does
It runs the playbook chain on a schedule, one region at a time: find signals, score accounts, route them to the owner with the right sequence, then learn from what happened. US is live. Other regions turn on in `config.yaml`. Code and scoring stay the same everywhere; only the config changes.

## Pattern: Dual-Layer Pipeline (B) with a Feedback Loop (D)
- **Layer 1, broad collection:** regulator and newsroom feeds for each region.
- **Layer 2, targeted search:** a Claygent or web search per account and signal type.
- **Feedback:** seller dispositions and meeting outcomes feed back into the score weights.

```
config.yaml (region on/off, sources, regulator clock)
        │
        ▼
Layer 1 ─ regulator decisions (OCC, FDIC), issuer/fund releases, chain + exchange announcements
Layer 2 ─ Clay: per-account search for each signal type in docs/icp.md
        │  merge + dedupe (account × signal × date)
        ▼
Signal Scanner ── 90-day window, source required, confidence label
        ▼
Qualification Scorer ── Fit + Timing (auto) | Access + Intent (CRM, intent data, Gong)
        ▼
Gate ── customer or open opp? → account owner (expansion), stop
        ▼
Router ── HOT: sales leader alert + AE (4h) | WARM: AE starts sequence (24h) | COLD: growth marketing air cover | PARK: re-scan
        ▲
Campaign touches (ads, checklist, webinar, demo request) ── raise Intent ── docs/campaign/
        ▼
CRM fields → Outreach today / Gong after migration (tier, score, signal, why_now, sequence)
        ▼
Feedback ── replies, meetings, "bad rec" flags → monthly weight review → Scorer
```

## Inbound uses the same router
Form fill, demo request or event lead → CRM owner check → owner within 5 minutes. With no owner, banks and trust banks go to the FI specialist, and payments, fintech and crypto go to the territory AE. An inbound lead from an account already scored by the engine skips the queue and carries its signal brief.

## Who does what
| Layer | Owner | Tool |
|---|---|---|
| Collection, dedupe, scheduling | Shell / Clay | Clay tables, scheduled runs |
| Judgment: signal relevance, why-now sentence, first-touch draft | Claude | Playbook skills; copy through humanizer |
| Access and Intent data | RevOps, Demand Gen | CRM, marketing automation, Gong |
| Action | AEs (no SDR team) | Outreach, then Gong |

## Scaling by region
A region turns on when it has three things: a regulator clock, signal sources and an owner map. A region moves to the next only after the stop rule passes. The stop rule: fewer than 2% of touches turning into meetings after 50 Tier 1 touches means pause and re-weight.

## Open
- CRM object model and intent data source (these feed Access and Intent).
- Clay plan and credit budget for email enrichment.
- Run frequency: weekly now. Move to daily once Clay is wired in.
