# The 60-minute version: if they hand you data and a clock

## What to expect
Clay's hiring guide lists four sample take-homes:
- outbound reply rate analysis
- **outbound campaign creation**
- hypothesis creation and testing
- inbound lead analysis

Only campaign creation is timed: **60 minutes**, working from the GTM data you're given. The Chainalysis JD and the Dec 14 interview point to that format, built around Chainalysis's own data and sales motion.

Graders look for three things:
- You **break the problem down**.
- You **state your assumptions and fallback logic**.
- You name **external levers** (new data, new signals) and **internal levers** (for example, routing delays between whoever qualifies and the AE).

The Chainalysis JD adds one more: being able to **tell verified evidence apart from assumptions**.

**The biggest risk is building too much.** If they give you data, work from it. Don't go find your own accounts.

## Minute by minute

| Min | Do | Output |
|---|---|---|
| 0–8 | Read the prompt and the data. Write the goal in one line. List what's missing. | Goal line + "data gaps" list |
| 8–12 | `npm run score -- their.csv --country "United States"` | `out/scored.csv`, `out/summary.md` (columns detected, fallbacks, Tier 1, held back) |
| 12–22 | Sanity-check the top 10 by hand. Fix Fit where the keywords guessed wrong. Pick **3–5 Tier 1** accounts and one sentence of why-now for each. | Tier 1 list with sources |
| 22–37 | Write **2–3 first-touch emails** using the template below and the messaging framework. Run humanizer rules. | `emails.md` |
| 37–45 | Write the AE handoff: who gets each account, SLA, context, escalation. | Section in README |
| 45–55 | Write the README using the template below: assumptions, fallbacks, evidence vs assumption, levers, what I'd test, stop rule. | `README.md` |
| 55–60 | Outline the 5-minute walkthrough. Stop. | 5 bullets |

**Don't build in the hour:** a UI, a live Clay table, more than 3 emails, or scoring weights you can't explain in one sentence. Mention them as next steps.

## README template (fill in, under one page)

```
# <Play name>: <region>

Goal: <one line: which sellers get which accounts, and why now>

Tier 1 (<n>):
| Account | Signal (date, source) | Confidence | Score | AE action + SLA |

How I scored: Fit (ICP match) + Timing (signal age) + Access + Intent, 1–5 each.
Tier 1 = sourced, ≤90 days, not a customer, Fit ≥ 4.

Assumptions and fallbacks:
- <field missing> → <what I did instead>
- Customers: <how excluded / routed to owner>

Evidence vs assumption: <n> Verified, <n> Likely, <n> Assumption (held back until verified)

AE handoff: owner → SLA → context the AE gets → escalation if missed

Levers:
- External: <new data source or signal that would improve this>
- Internal: <routing, SLA, CRM hygiene, marketing air cover>

What I'd test first: <one test>. Stop rule: <threshold>.

Not done in the hour: <list>
```

## First-touch email template (under 100 words, AE voice)

```
Subject: <the signal, in their words>

{{first_name}},

<The signal, with the date: one sentence.> <What it means for their compliance team: one sentence.>

<One question about how they handle it today.>

<What Chainalysis does that's relevant: one sentence, a claim from the approved proof list.>

<One small ask: 20 minutes or a specific read.>

{{sender_name}}
```

## Practice run
Start with `practice-prompt.md`, set a 60-minute timer, then grade yourself with `practice-rubric.md`.

`data/practice/practice-dataset.csv` is a **fictional** 10-row file with the traps a real dataset has:
- messy column names
- a missing source
- an existing customer
- a non-US account
- a stale signal
- an off-ICP company
- one demo request

Score it, then write the README from the template above in 60 minutes. Expected Tier 1:
1. Practice Platform (HOT)
2. Practice Asset Manager
3. Practice Pay Co
4. Practice Trust Bank
