# Campaign brief: "GENIUS Act, January 18: Are You Ready?"

> This is the Demand Gen layer of the outbound play. The campaign creates the Intent that turns COLD accounts WARM. Sellers act once intent exists. Region: US (Phase 1 of the Americas).

## Why now
The GENIUS Act takes effect **January 18, 2027**. The OCC's final rule ([Oct 21, 2026](https://cryptobriefing.com/occ-final-rule-stablecoin-rewards-genius-act/)) and the FDIC's final rule (Dec 10, 2026) are both out. Under the Act, a permitted payment stablecoin issuer is **treated as a financial institution under the Bank Secrecy Act**. It must run an effective AML and **sanctions compliance program** and file an **annual compliance certification** ([FinCEN/OFAC proposed rule, Apr 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-10/html/2026-06963.htm); [Steptoe](https://www.steptoe.com/en/news-publications/blockchain-blog/the-genius-act-and-financial-crimes-compliance-a-detailed-guide.html)).

That is a regulatory deadline. The campaign targets the people who have to meet it, and the institutions that hold reserves for them, issue coins for others, or distribute those coins.

## Objective
Before and after Jan 18, move target accounts from COLD to WARM. That means getting at least one buying-committee member to engage with campaign content, so that sellers start sequences on accounts that are already engaged.

## Audience
The four ICP segments in `docs/icp.md`. They start with the six scored accounts in `data/accounts.csv` and expand with Clay lookalikes (`docs/clay/table-spec.md`).

| Segment | Example accounts | Who we target |
|---|---|---|
| 1. Bank and trust-bank issuers | SoFi, Agora | CCO, BSA/AML Officer |
| 2. Issuance platforms | Bastion, Fiserv | Head of Financial Crime Compliance, Head of Digital Assets |
| 3. Distributors and payments | Western Union | CCO, Financial Crimes |
| 4. Reserve holders | Invesco | Fund compliance, Head of Digital Assets |

## Offer: the GENIUS Readiness Check
A free, 30-minute review built on Chainalysis data. It is a different deliverable for each segment, and each one is an asset in `docs/content/content-plan.md`.

| Segment | What the account gets |
|---|---|
| Issuers | Where their coin went last month: main counterparty types and any sanctioned exposure |
| Issuance platforms | The same read for one client token they choose |
| Distributors | Their coin's flows by market, including flows that leave exchanges |
| Reserve holders | One issuer of their choice, reviewed onchain |

## Channels and timeline

| When | Channel | Owner | What |
|---|---|---|---|
| Dec 16 – Jan 18 | LinkedIn ABM ads | Growth marketing | 4 segment variants, targeted to the account list. CTA: Readiness Check or checklist |
| Dec 16 | Readiness checklist (gated) | Growth marketing | `docs/content/genius-readiness-checklist.md` |
| Jan 5 – Jan 13 | Webinar invites | Growth marketing | Email and LinkedIn to the account list |
| **Wed Jan 13, 2027** (proposed) | Webinar: "What the GENIUS Act changes for stablecoin compliance" | Growth marketing + GTME + a Chainalysis expert | 30 minutes, with Q&A |
| Dec 16 onward | Nurture email, 3 emails | GTME drafts, growth marketing sends | `docs/content/nurture-emails.md`. Goes to contacts who are **not** in a seller sequence |
| On WARM | Seller sequence | AE | `docs/sequences/` for the account's signal type |
| After Jan 18 | Pivot to "your first exam" | Growth marketing | Same assets, reframed |

## How engagement raises Intent
These scores follow the playbook's 1–5 Intent scale and are coded in `lib/engine.ts`. An account's Intent is its **highest** touch.

| Touch | Intent |
|---|---|
| No engagement | 2 |
| Ad engagement (click) | 3 |
| Checklist download | 3 |
| Webinar registration or attendance | 4 |
| Readiness Check request or demo request | 5 |

The math, using today's scores:
- **Invesco, SoFi, Agora and Bastion (12):** one checklist download lifts Intent to 3, for 13 (WARM). That starts the sequence.
- **Western Union and Fiserv (11):** these need a webinar registration (Intent 4) to reach 13 (WARM).
- **Any account:** a Readiness Check request (Intent 5) puts it at 14 or 15 (WARM).
- **HOT:** the four accounts at 12 also need a warm path in the CRM (Access 4), which brings them to 17: HOT, and the sales leader is alerted. Western Union and Fiserv would reach 16, so they need a strong owner relationship (Access 5) to go HOT. Any inbound demo request goes straight to the owner through the router, whatever the score.

## Success metrics
Baselines don't exist yet, so targets get set after the first 30 days. Tracked in `npm run report`:
- Accounts engaged, and the COLD→WARM conversion rate
- Webinar registrations and attendees from target accounts
- Readiness Checks requested and delivered
- Meetings booked from WARM and HOT accounts
- Opportunities created, and pipeline $
- Speed to lead: time from HOT to first seller action

## Dependencies and risks
- **Growth marketing capacity.** This play assumes growth marketing runs the LinkedIn ABM ads and nurture emails on the same account list. If they can't, COLD accounts stay cold and the play falls back to signal-only outbound.
- **Solutions engineering time** to run Readiness Checks. Each one is a real analysis, so cap them at the number the team can deliver in a week.
- **Legal and compliance review** of the checklist and webinar. Both describe a regulation.
- **Budget:** open (ad spend, webinar platform).
