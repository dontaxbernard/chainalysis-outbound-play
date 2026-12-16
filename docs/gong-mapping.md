# Outreach → Gong: how the play moves

## What actually syncs
- **Calls.** Gong connects to Outreach and pulls calls directly. During setup it imports the last 90 days of calls ([Gong help: Outreach API](https://help.gong.io/docs/outreach-api)).
- **Not synced.** Outreach's own comparison says Gong sends Outreach metadata into Gong and Outreach imports Gong recordings. Neither connection syncs deal data, sequences, prospects or email activity ([Outreach](https://www.outreach.ai/resources/blog/gong-outreach-comparison)).
- **Gong Engage.** Gong runs multi-step flows across email, calls and LinkedIn through Gong Engage, which is licensed separately (same source).

**The design choice:** the CRM is the system of record for everything the play writes. Outreach today, and Gong Engage after the migration, read from the CRM. Neither one is the source of truth.

## Field and step map

| Play field (CRM) | Outreach today | Gong after migration | Sync |
|---|---|---|---|
| `playbook_tier`, `composite`, `fit`/`timing`/`access`/`intent` | Account custom fields (read from CRM) | Account fields in Gong (read from CRM) | CRM → both |
| `signal`, `signal_date`, `signal_source`, `why_now` | Account custom fields; merge fields in Day 1 copy | Account fields; available to reps on the account | CRM → both |
| `sequence` (file in `docs/sequences/`) | One Outreach sequence per file; AE enrolls on WARM | One Gong Engage flow per file; rebuilt from the same file | Rebuilt by hand once per trigger. Sequences don't sync |
| Email sends, opens, replies | Outreach activity | Gong Engage activity | Doesn't sync. Reconcile in the CRM or warehouse |
| Calls | Outreach dialer | Gong recording and analysis | Outreach → Gong (calls only) |
| `marketing_touches` | Read only | Read only | Marketing automation → CRM |
| Disposition, meeting, opp, "bad rec" | Logged to CRM by the AE | Logged to CRM by the AE | CRM, feeds `data/dispositions.csv` → `npm run report` |

## Migration steps
1. Rebuild the five sequence files as Gong Engage flows. The copy is the same and lives in `docs/sequences/`.
2. Point Gong's account view at the same CRM fields.
3. Run both tools in parallel for two weeks. Reconcile email activity in the CRM.
4. Turn off Outreach sequences one trigger at a time.

**Open:** confirm Chainalysis's Gong Engage license and CRM (Salesforce or HubSpot) with RevOps.
