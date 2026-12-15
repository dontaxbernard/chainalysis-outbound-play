# Federal Charter: Outreach Sequence

> Built with the Outreach Sequence Builder skill. Copy edited with humanizer. Written for Agora, with Bastion's lines shown where they differ.

**Deadline:** both signals pass 90 days on **Dec 17, 2026**. If Day 1 hasn't gone out by then, park both accounts until the next charter event (final approval or an opening date), which resets the clock.

## Trigger
On Sep 18, 2026, the OCC gave conditional approval for a national trust bank charter to a stablecoin issuer ([American Banker](https://www.americanbanker.com/news/occ-approves-trust-charters-for-bastion-agora-and-catena)).
- **Agora:** preliminary conditional approval for Agora National Trust Bank. Agora intends to move AUSD issuance there from Agora Bermuda.
- **Bastion:** conditional approval to convert its New York trust company into a national trust bank. Bastion issues white-label stablecoins for companies such as Sony Bank.

**What it reveals:** the bank is being built now, and its BSA/AML program has to be ready before it opens. For an issuer, that program includes watching the coin after it leaves the mint. The OCC's GENIUS rule takes effect Jan 18, 2027.

## Target persona
- **Primary:** Chief Compliance Officer, who owns the bank's BSA/AML program.
- **Champion:** the executive leading the trust bank build-out.
- **Segment:** 1 (Agora) and 2 (Bastion) in `docs/icp.md`.

## Angle
- **Insight:** examiners will ask how the bank monitors its tokens onchain, and the answer has to exist before opening day.
- **Bridge:** Chainalysis does that monitoring for stablecoin issuers today.
- **Opener:** "Agora's OCC decision letter says AUSD issuance will move from Agora Bermuda to the new national trust bank."
- **Ask:** a 30-minute walkthrough of how other issuers set up onchain monitoring.

## Sequence
5 touches over 13 days. Merge fields: `{{first_name}}`, plus `{{sender_name}}` and `{{sender_phone}}` from the sending platform.

### Day 1, Email (CCO): lead with the signal
Use `emails.md` #3 (Agora) and #4 (Bastion) as written.

**Subject (A/B), Agora:** Monitoring AUSD before the bank opens
**Subject (A/B), Bastion:** Your national charter and client tokens

**Objection addressed:** "Not the right time." The bank is being built now.
**Tone:** peer to peer.

---

### Day 3, LinkedIn (CCO): connect

**Agora:** Congrats on the OCC approval for Agora National Trust Bank. I work with compliance teams at stablecoin issuers on how they monitor a coin after it's minted. Glad to connect while you build out the bank.
*(213 characters)*

**Bastion:** Congrats on the OCC approval to convert to a national trust bank. I work with compliance teams at stablecoin issuers on monitoring each token after it's minted. Glad to connect.
*(190 characters)*

**Objection addressed:** "I don't know you." This is a low-stakes way to become familiar.
**Tone:** brief. No ask.

---

### Day 6, Email (CCO): new value, the pre-opening exam

**Subject:** Your pre-opening exam
**Subject (A/B):** What the OCC reviews before you open

**Agora:**

{{first_name}},

Before Agora National Trust Bank opens, the OCC will run a pre-opening exam, and the BSA/AML program has to be in place for it.

For an issuer, that program covers how you watch AUSD after it leaves the mint: which wallets hold it, and when it reaches sanctioned or illicit addresses.

I can walk your team through how other issuers set that up. Would 30 minutes next week work?

{{sender_name}}

**Bastion:** replace "Agora National Trust Bank" with "the national trust bank", and "AUSD" with "each client's token".

**Objection addressed:** "We'll build it in-house." The walkthrough shows the scope before they commit to building it.
**Tone:** practical and specific.

---

### Day 9, Phone (CCO): pattern interrupt

**Opener:** "{{first_name}}, {{sender_name}} from Chainalysis. Quick one about monitoring AUSD once the trust bank opens."
(Bastion: "monitoring client tokens once the conversion is final.")

**Talk track:**
- Ask about the timeline to opening or conversion, and when the BSA/AML program gets locked.
- Ask what covers onchain activity today: in-house, a vendor, or not decided yet.
- If a vendor is already in place, ask what it covers after mint, and offer a side-by-side on one week of activity.
- Close: the 30-minute walkthrough, or the name of whoever owns the decision.

**Voicemail:** "Hi {{first_name}}, it's {{sender_name}} from Chainalysis. Your bank's BSA program will need to show how you monitor the coin after mint, and that's the work we do for issuers. I'll follow up by email. My number is {{sender_phone}}."

**Objection addressed:** "We need to involve more people." The call asks who owns the decision.
**Tone:** brief. Questions first.

---

### Day 13, Email (CCO): leave the door open

**Subject:** AUSD activity, if useful
**Subject (A/B):** Closing the loop

**Agora:**

{{first_name}},

I'll leave it here. If it helps during the build-out, I can send a short read of where AUSD moved onchain last month: the main counterparties by type, and any sanctioned exposure. Reply yes and I'll send it.

{{sender_name}}

**Bastion:** replace "where AUSD moved" with "where one client token of your choice moved".

**Objection addressed:** "No budget yet." The offer costs them nothing.
**Tone:** low pressure. The offer stays open.

---

## Objection playbook

| Objection | Response | Used in |
|---|---|---|
| "We'll build it in-house" | Walk through the scope first: wallets, sanctions, illicit exposure, across chains | Day 6 |
| "We already have a vendor" | A side-by-side on one week of activity | Day 9 |
| "Not until the bank opens" | The pre-opening exam needs the program in place before opening | Day 6 |
| "Need to involve others" | Ask who owns the BSA/AML program | Day 9 |

## KPI targets
These are the skill's defaults. Replace them with Outreach/Gong actuals after 50 sends.

| Metric | Target |
|---|---|
| Email reply rate | 8–12% |
| LinkedIn accept rate | 30–40% |
| Positive reply rate | 4–6% |
| Sequence completion | 70%+ |

## Before Day 1
- Check the CRM for both accounts. Route customers and open opportunities to the account owner.
- Confirm that a solutions engineer can produce the activity read offered on Day 13.
