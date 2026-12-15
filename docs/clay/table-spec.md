# Clay build: Signal Engine v0

This is the Clay layer of `docs/agents/signal-engine/architecture.md`. Each region gets one Clay workbook with three tables. The column logic matches `data/accounts.csv`, so the CSV can be read as a v0 export of these tables.

## Table 1: Accounts (one row per account)

| Column | Type | Source / formula |
|---|---|---|
| Domain | Input | ICP list or CRM import |
| Company | Enrichment | Clay company lookup |
| HQ country | Enrichment | Clay company lookup. Filtered on the region in `config.yaml` |
| Segment | Claygent | Prompt A below |
| Fit | Formula | Segment match = 5, partial = 4, none = 0. A person confirms on first review |
| CRM status | Integration | CRM lookup: customer, open opportunity or none. Rows with "customer" or "open opp" go to the owner and leave the play |

## Table 2: Signals (one row per account × signal)

| Column | Type | Source / formula |
|---|---|---|
| Domain | Lookup | From Accounts |
| Signal type | Claygent | Prompt B below. One run per signal type in `docs/icp.md` |
| Signal, date, source URL | Claygent | Prompt B output |
| Confidence | Formula | Regulator or company domain = Verified. Trade press = Likely. Anything else = Assumption |
| Age (days) | Formula | `DATEDIFF(TODAY(), {Date})` |
| Timing | Formula | Age ≤ 7 → 5; ≤ 30 → 4; ≤ 90 → 3; else 2 |
| In window | Formula | Age ≤ 90 AND Confidence ≠ Assumption |

## Table 3: Scored accounts (one row per account, strongest in-window signal)

| Column | Type | Source / formula |
|---|---|---|
| Timing | Rollup | MAX(Timing) over in-window Signals |
| Access | Integration | CRM relationship (owner touched in last 90 days = 4, known contact = 3, else 2) |
| Intent | Integration | Marketing automation and Gong (demo request = 5, webinar or pricing page = 4, content = 3, else 2) |
| Composite | Formula | `{Fit} + {Timing} + {Access} + {Intent}` |
| Tier | Formula | ≥17 HOT, ≥13 WARM, ≥9 COLD, else PARK (thresholds from `config.yaml`) |
| Contacts | Clay people search | People search below, max 4 per account |
| Sequence | Formula | Lookup from signal type to the matching file in `docs/sequences/` |
| Push | Integration | HOT and WARM write to the CRM fields listed in the README. Outreach (later Gong) enrolls the sequence |

## People search used for `data/contacts.csv`

```
select from people where experiences.any(is_current = true and job_title is_similar_to
("Chief Compliance Officer", "BSA Officer", "Head of AML", "Head of Financial Crimes Compliance", "Head of Digital Assets"))
limit 4 by clay_company_id
```

Contacts come from Clay's public people data, not the CRM. Confirm each person's current role before sending. No email enrichment was run, so no Clay credits were spent.

## Prompt A: segment (Claygent)

```
Company: {Company} ({Domain})
Decide which ONE segment fits, using only public sources you can cite:
1 Bank or trust-bank issuer: issues its own payment stablecoin, or holds/seeks a bank or trust charter to do so
2 Issuance platform: issues or runs stablecoins for other companies or institutions
3 Distributor or payments: distributes a stablecoin issued by someone else (remittance, PSP, exchange)
4 Reserve holder: manages or custodies reserves for stablecoin issuers (fund, custodian)
0 None
Return JSON: {"segment": 0-4, "evidence": "<one sentence>", "source_url": "<url>"}
If you cannot cite a source, return segment 0.
```

## Prompt B: signal (Claygent, one run per signal type)

```
Company: {Company} ({Domain})
Signal type: {Signal type}   (one of: charter decision, stablecoin launch, new chain, new corridor or exchange listing,
platform go-live, stablecoin reserve change, compliance hiring)
Find the most recent event of this type in the last 90 days.
Rules:
- Use only sources that name this company and this event. Prefer regulator pages and the company's own release.
- Give the event date, not the article date, when both are stated.
- If nothing qualifies, return {"found": false}.
Return JSON: {"found": true, "signal": "<one sentence, facts only>", "date": "YYYY-MM-DD", "source_url": "<url>"}
```

## Run schedule
- Signals table: weekly, Monday 6am PT, US region only. This matches the scheduled Signal Scanner.
- Scored accounts: recalculated whenever a signal row or CRM field changes.
