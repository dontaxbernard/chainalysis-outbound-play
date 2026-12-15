# New Chain Launch: Outreach Sequence

> Built with the Outreach Sequence Builder skill. The copy was edited with humanizer. Written for SoFi.

## Trigger
An issuer deploys its stablecoin on another chain. The live case is SoFiUSD, issued by SoFi Bank N.A., which went live on Polygon on Nov 12, 2026 ([The Block](https://theblock.co/news/ecosystems/2026-11-12-sofiusd-goes-live-on-polygon-as-bank-issued-stablecoin-expands-reach-438542)). It already ran on Ethereum and Solana, and SoFi app members have been able to hold it since May 27, 2026.

**What it reveals:** each new chain adds holders and transfers that the bank's monitoring has to cover. SoFi Bank is a national bank, so the OCC's GENIUS rule applies once it takes effect on Jan 18, 2027.

## Target persona
- **Primary:** BSA/AML Officer, SoFi Bank N.A.
- **Champion:** the head of SoFi's crypto and stablecoin business.
- **Segment:** 1 (`docs/icp.md`).

## Angle
- **Insight:** coverage tends to lag behind a chain launch. The product team ships, and monitoring catches up later.
- **Bridge:** Chainalysis monitors stablecoin transfers for issuers on Ethereum, Solana and Polygon.
- **Opener:** "SoFiUSD went live on Polygon on November 12."
- **Ask:** a look at SoFiUSD activity on Polygon, taken from Chainalysis data.

## Sequence
5 touches over 13 days. Merge fields: `{{first_name}}`, plus `{{sender_name}}` and `{{sender_phone}}` from the sending platform.

### Day 1, Email (BSA/AML Officer): open with the signal
Use `emails.md` #2 as written.
**Subject (A/B):** Polygon coverage for SoFiUSD
**Objection it heads off:** "Not the right time." The answer is January 18.

---

### Day 3, LinkedIn (champion): connect

Congrats on taking SoFiUSD to Polygon. I work with compliance teams at stablecoin issuers on monitoring a coin across chains. Glad to connect as you add networks.
*(162 characters)*

**Objection it heads off:** "This isn't my area." The champion owns chain launches, so compliance sign-off sits in their path.

---

### Day 6, Email (BSA/AML Officer): something new, a chain comparison

**Subject:** SoFiUSD by chain
**Subject (A/B):** Where SoFiUSD holders are

{{first_name}},

One idea for the Polygon launch: compare who holds SoFiUSD on each chain. Exchanges, payment apps and unhosted wallets can look very different from Ethereum to Solana to Polygon, and so can the risk.

I can pull that comparison from Chainalysis data and walk your team through it in 20 minutes. Would next week work?

{{sender_name}}

**Objection it heads off:** "Our current monitoring is fine." The comparison shows whether Polygon looks like the chains they already cover.

---

### Day 9, Phone (BSA/AML Officer): break the pattern

**Opener:** "{{first_name}}, {{sender_name}} from Chainalysis. Quick question about SoFiUSD on Polygon."

**Talk track:**
- Ask whether Polygon transfers fall under the same monitoring as Ethereum and Solana, and who decided that.
- Ask which chains are next on the roadmap.
- If a vendor is in place, ask whether it covers all three chains, and offer the chain comparison as a check.
- Close: 20 minutes on the comparison.

**Voicemail:** "Hi {{first_name}}, it's {{sender_name}} from Chainalysis. I can show you who holds SoFiUSD on Polygon compared with Ethereum and Solana. I'll send the offer by email. My number is {{sender_phone}}."

---

### Day 13, Email (BSA/AML Officer): leave the door open

**Subject:** Before the next chain
**Subject (A/B):** Closing the loop on Polygon

{{first_name}},

I'll leave it here. When SoFiUSD goes to its next network, the chain comparison offer still stands. Reply with the chain and I'll send what we see.

{{sender_name}}

---

## Objection playbook

| Objection | Response | Used in |
|---|---|---|
| "We already monitor SoFiUSD" | A chain comparison checks whether Polygon is covered the same way | Day 6, Day 9 |
| "Not before January" | The GENIUS rule takes effect Jan 18 | Day 1 |
| "Talk to the product team" | The champion gets the connection request | Day 3 |

## KPI targets
These are the skill's defaults. Replace them with actuals after 50 sends.

| Email reply | LinkedIn accept | Positive reply | Completion |
|---|---|---|---|
| 8–12% | 30–40% | 4–6% | 70%+ |

## Before Day 1
- Run the CRM check.
- Confirm a solutions engineer can produce the chain comparison.
