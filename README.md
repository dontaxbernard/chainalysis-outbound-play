# Chainalysis outbound play: stablecoin compliance, Americas

The job of this build is to give sellers clear, evidence-based insights and a recommended action for every account. Each row answers five questions: **which account, why now, who to contact, what to say and what happens if no one acts.**

It's built for a demand gen team with no SDR layer. Marketing and the signal layer find the account, and the play hands the rep a brief instead of a lead.

## What's here

| Path | What it is |
| --- | --- |
| `data/accounts.csv` | 26 Americas accounts: signal, source, confidence, tier, causal logic, persona, recommended action, SLA and next step |
| `emails.md` | Five first-touch emails for the top net-new accounts, edited with [humanizer](https://github.com/blader/humanizer) |
| `app/` | One-page table that reads `data/accounts.csv`. Click an account for its brief. |
| `loom-link.md` | 5-minute walkthrough (to be added) |

Run it locally with `npm install` then `npm run dev`. Deploy with `npx vercel --prod`. There are no environment variables, database or auth.

## The play

1. **Signal.** An account does something that creates a new monitoring obligation: launches or pilots a stablecoin, gets a charter that allows custody or issuance, takes on issuer reserves, or comes under a new licensing regime.
2. **Tier.** Tier 1 needs a recent, sourced signal tied to issuance, custody or reserves. Existing customers are pulled out and routed to their account owner.
3. **Action.** Tier and segment set the channel: email to the persona, a call from the financial institutions specialist for enterprise banks, LinkedIn where a vendor may already be in place, or wait.
4. **SLA.** Email and call actions are due within 24 hours, LinkedIn within 48.

## What the rep does in the next 15 minutes

1. Opens the table, filters to Tier 1, sorts by action.
2. Checks the account in Salesforce. If it's an existing customer, the account owner takes it instead.
3. Finds the named contact for the listed persona and sends the matching email from `emails.md` plus a LinkedIn connect.
4. Logs the touch in Salesforce against the play.

**If no one acts:** a Tier 1 account with no touch inside its SLA alerts the sales manager and gets reassigned. A reply or meeting request goes to the territory AE within 15 minutes.

## Assumptions

- Chainalysis's stablecoin risk management buyers are issuers, financial institutions acting as reserve holders or custodians, exchanges and PSPs, as its [stablecoin page](https://www.chainalysis.com/stablecoin-risk-management/) describes. If the real ICP is narrower, the tiers need recalibrating.
- The play starts in the Americas: the US first, then Brazil and Mexico, where Chainalysis's 2026 adoption research shows fast stablecoin growth.
- The buyer is the BSA/AML officer, CCO or head of digital assets. Messaging leads with regulatory obligations, not efficiency.
- Enterprise banks (JPMorgan, Citi, Fidelity) go to the financial institutions specialist by call, not into a sequence.

## Evidence discipline

| Confidence | Meaning |
| --- | --- |
| Verified | Stated in a regulator release, company release or primary filing |
| Likely | Reported by reputable trade press, not yet confirmed at the source |
| Assumption | My inference; check before outreach |

Every row carries its source URL and a one-line causal logic explaining why the signal predicts need.

## What's simulated

- **No Clay credits were spent.** I researched accounts and signals by hand from public sources to show what a Claygent research column would return. The CSV imports straight into Clay.
- **Customer status is partly unknown.** Without CRM access, I only marked accounts as existing customers where Chainalysis or the press says so publicly (BNY, BVNK, Crypto.com). Every other account needs a CRM check before any send.
- **Contacts are roles, not names.** Names and emails come from Clay enrichment after the CRM check.

## Backtest

I checked the signal definitions against three accounts Chainalysis has named publicly as customers:

| Account | Would the play have flagged it? |
| --- | --- |
| BNY | Yes: launched a digital assets unit before its 2022 Chainalysis partnership |
| BVNK | Yes: stablecoin payments infrastructure is a Tier 1 segment |
| Crypto.com | Yes: exchange with custody, plus a new trust bank charter |

This shows the segments fit. It doesn't prove the timing works. That needs Chainalysis's closed-won dates.

## What I'd test first

1. **Backtest against closed-won.** Score 5 to 10 closed-won accounts from Salesforce and adjust the tiers.
2. **False positives.** Run the signals on 50 accounts and count how many a seller would reject.
3. **Stop rule.** If a play produces under 2% meeting conversion after 50 touches, retire it and move the Clay credits to the next play.
4. **Custodians vs. issuers.** My hypothesis is that reserve custodians convert faster than issuers because they carry risk from both issuers and regulators. Compare meeting rates.
5. **Language.** Spanish and Portuguese emails for Mexico and Brazil against English.
6. **On-chain signals.** With Chainalysis data, add new stablecoin contract deployments and mint and burn changes. Public tools can't do this reliably.

## What would break at scale

- **Press dates drift.** Trade press can lag the real event. Regulator and company releases are the source of truth.
- **Popular signals get crowded.** Every vendor reads the same OCC releases, so speed and specificity matter more than the signal itself.
- **Existing-customer collisions.** Emailing a current customer from an outbound play damages trust. The CRM check is a hard gate.
- **Enterprise banks ignore sequences.** They stay with the specialist.

## Time and scope

Built in about three hours. With more time: a live Clay table using the research prompt, a webhook receiver for inbound lead routing, and Salesforce tagging by play.
