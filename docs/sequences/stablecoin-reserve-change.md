# Stablecoin Reserve Change: Outreach Sequence

> Built with the Outreach Sequence Builder skill. The copy was edited with humanizer. Written for Invesco, which is the live signal right now.

## Trigger
A stablecoin's reserves change place. That happens when an asset manager or custodian launches a vehicle to hold issuer reserves, or when an issuer moves its reserves or changes custodian.

Live case: on Nov 17, 2026, Invesco launched the **Invesco Stablecoin Reserves Onchain Fund (IROXX)**. It is a GENIUS-compliant money market fund for payment stablecoin reserves, and the first publicly registered fund on Superstate's FundOS ([Blockonomi](https://blockonomi.com/stablecoin-issuers-get-new-treasury-fund-from-invesco-under-genius-act-rules/)). The OCC's final rule makes the GENIUS Act effective Jan 18, 2027.

**What the signal reveals:** the fund's investors will be stablecoin issuers. Before a reserve holder takes on an issuer as an investor, it has to know that issuer, and an issuer's footprint is onchain: the wallets it mints from and where its coin ends up.

## Target persona
- **Primary:** Head of AML or fund compliance at Invesco, who owns investor onboarding.
- **Champion:** Global Head of Digital Assets, who owns IROXX.
- **Segment:** 4, Reserve holders (`docs/icp.md`).

## Angle
- **Insight:** Issuers have about five weeks to move reserves into eligible assets, so onboarding requests to reserve funds are likely to bunch up before Jan 18. Every request is a new issuer with an onchain history to review.
- **Bridge:** Chainalysis already screens stablecoin activity for issuers and for the institutions that hold their reserves. Reserve holders and custodians appear by name on its stablecoin risk management page.
- **Opener:** "IROXX went live on November 17, and its investors will be stablecoin issuers moving reserves in before January 18."
- **Ask:** "Want me to run one sample issuer through Chainalysis and send you what we see?"

## Sequence
Five touches over 13 days, with at least two days between each and no channel used twice in a row. Merge fields: `{{first_name}}`, plus `{{sender_name}}` and `{{sender_phone}}`, which the sending platform fills in for the AE.

### Day 1, Email (Head of AML): open on the signal

**Subject:** IROXX and your issuer investors
**Subject (A/B):** Who's behind the wallets in IROXX

{{first_name}},

IROXX went live on November 17, and its investors will be stablecoin issuers moving reserves in before the GENIUS Act takes effect on January 18.

Each of those issuers has an onchain history: the wallets it mints from, and where its coin ends up. Knowing your investor now includes that.

How is your team reviewing issuer wallets today?

If it's useful, I can run one sample issuer through Chainalysis and send you what we see.

{{sender_name}}

**Objection addressed:** "Not the right time." January 18 sets the timing.
**Tone:** a peer asking how they handle it, not a pitch.

---

### Day 3, LinkedIn (Global Head of Digital Assets): connect with the champion

Congrats on launching IROXX on FundOS. I'm on the Chainalysis team that works with stablecoin issuers and the institutions holding their reserves. I'm glad to share how reserve holders are checking issuer wallets ahead of January 18.

*(233 characters)*

**Objection addressed:** "This isn't my area." It's addressed to the product owner, who needs compliance to say yes before inflows arrive.
**Tone:** short. No ask beyond connecting.

---

### Day 6, Email (Head of AML): new value, a comparison

**Subject:** Re: IROXX and your issuer investors
**Subject (A/B):** One question on issuer onboarding

{{first_name}},

One more thought on IROXX. Some teams already have a vendor that screens crypto wallets, which covers the wallets of people they onboard. Issuer review asks something else: what does this issuer's coin touch after it's minted?

If you already use a tool for this, I'd be glad to run the same issuer through both and send you the two results side by side.

Is that worth 20 minutes?

{{sender_name}}

**Objection addressed:** "We already have a solution." The ask is a comparison, not a replacement. Elliptic sells a product aimed at banks, custodians and asset managers that hold issuer reserves, so expect it to come up.
**Tone:** practical. One clear offer.

---

### Day 9, Phone (Head of AML): pattern interrupt

**Opener:** "{{first_name}}, {{sender_name}} from Chainalysis. Quick one about the issuers coming into IROXX."

**Talk track:**
- Ask who on the fund side signs off on onboarding a new stablecoin issuer as an investor.
- Ask what that review covers onchain today, and whether a vendor is already involved.
- Offer the sample: one issuer of their choice, reviewed in Chainalysis, results sent by email.
- If someone else owns it, ask for the name and whether you can mention that you spoke.

**Voicemail:** "Hi {{first_name}}, it's {{sender_name}} from Chainalysis. IROXX's investors will be stablecoin issuers, and each has a wallet history worth checking before January 18. I'll email you an offer to review one issuer of your choice. You can reach me at {{sender_phone}}."

**Objection addressed:** "We need to involve more people." The call asks who owns the decision.
**Tone:** brief. Ask questions, don't pitch.

---

### Day 13, Email (Head of AML): leave the door open

**Subject:** One issuer, checked
**Subject (A/B):** Closing the loop on IROXX

{{first_name}},

I'll leave it here for now. If issuer onboarding for IROXX comes up after January 18, the offer stands: send me one issuer's name and I'll send back what Chainalysis sees on its wallets. You won't need a call.

{{sender_name}}

**Objection addressed:** "Too expensive / no budget." The offer is free and needs no call.
**Tone:** no guilt, and the offer stays open.

---

## Objection playbook

| Objection | Response | Used in |
|---|---|---|
| "We already have a vendor" | Offer the same issuer run through both tools, side by side | Day 6, Day 9 |
| "Not the right time" | Issuers need eligible reserves by Jan 18; onboarding happens now | Day 1 |
| "Fund compliance doesn't look onchain" | The investor is a stablecoin issuer, so its activity is onchain | Day 1, Day 6 |
| "I need to bring in others" | Ask who owns issuer onboarding, and offer a sample they can pass along | Day 3, Day 9 |

## KPI targets
These targets are the skill's defaults, not Chainalysis benchmarks. Replace them with real numbers from Outreach or Gong after 50 sends.

| Metric | Target |
|---|---|
| Email reply rate | 8–12% |
| LinkedIn accept rate | 30–40% |
| Positive reply rate | 4–6% |
| Sequence completion | 70%+ |

## Reuse for the next reserve change
The same sequence applies when State Street (SSCXX), JPMorgan (JLTXX), Morgan Stanley (MSNXX) or another reserve holder shows a new reserve signal within 90 days. Change the Day 1 fact and the date. The rest stays the same.

## Before Day 1
- CRM check: is Invesco already a customer, or does it have an open opportunity? If so, route to the account owner and don't send.
- Confirm that Chainalysis can produce the sample issuer review the sequence offers, and who on the team runs it.
