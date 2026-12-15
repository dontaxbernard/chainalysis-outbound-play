# Loom script (5 minutes)

This is the script only. `loom-link.md` is still on hold until Donta says go.

**One account, start to finish: Invesco.** Then one line on how the build scales.

## 0:00–0:30 | The goal
"The success measure for this role is giving sellers clear, evidence-based insights and recommended actions. So I built the system that produces those, not a list. I'll walk one account through it start to finish."

*Screen: README, "The answer first" table.*

## 0:30–1:15 | Who we sell to and why now
"Phase 1 is the US. There are four segments: bank issuers, issuance platforms, distributors, and the institutions that hold issuer reserves. They all share one deadline. The GENIUS Act takes effect January 18, under the OCC's final rule from October 21."

*Screen: `docs/icp.md` segments table.*

## 1:15–2:15 | Signal to score
"Invesco launched IROXX on November 17. It's a GENIUS-compliant fund that holds stablecoin reserves. That's a stablecoin reserve change, and its investors will be issuers. Every row carries a dated source and a confidence label, and nothing older than 90 days gets in. The score is Fit plus Timing plus Access plus Intent. Invesco scores 12, which is COLD, because I left Access and Intent at 2 until there's evidence. A signal tells you who to work. It doesn't tell you whether they're engaging. That data is CRM, intent and Gong, which is Demand Gen's side. One point moves this account to WARM."

*Screen: the table app, Invesco row expanded. Then `docs/signals/invesco.md`.*

## 2:15–3:15 | Route and act
"Here's what the seller gets: the why-now sentence, named contacts from Clay, what to lead with, and the sequence. If Invesco comes in inbound, the router checks for an owner first, sends it to the FI specialist if there isn't one, and moves it ahead of the queue because it's already scored. Five-minute SLA. The reserve-change sequence is five touches over 13 days, written for an AE to send, since there's no SDR team."

*Screen: `npm run route` output, then `docs/sequences/stablecoin-reserve-change.md` Day 1.*

## 3:15–4:00 | Measure and learn
"Sellers log outcomes and flag bad recommendations. The weekly report shows SLA hit rate, seller acceptance, and meetings by tier and by signal type. The stop rule: under 2% meetings after 50 touches means pause and re-weight before scaling. A weekly job re-scores signal ages and parks expired signals. Agora and Bastion drop out on December 17 unless someone works them."

*Screen: `npm run report`, `.github/workflows/rescan.yml`, `npm test` passing.*

## 4:00–4:40 | Competition
"Elliptic sells a product built for reserve holders, so sellers will hear about it. The battlecard covers where we win: both sides of the reserve relationship, the coin's whole ecosystem through Sentinel, and contract risk through Hexagate. The ask is one issuer run through both tools."

*Screen: `docs/battlecards/elliptic.md`.*

## 4:40–5:00 | Scale
"This is play one in region one. The engine stays the same everywhere. Turning on Mexico and Brazil, then the UK and EU, then APAC, is a config change, and each one only happens after the stop rule passes."

*Screen: `docs/agents/signal-engine/config.yaml`.*
