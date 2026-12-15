# Day 1 emails: US Tier 1

There is one first-touch email per account, listed in priority-board order (`docs/signals/README.md`). Each email opens on the account's own dated signal, stays under 100 words and makes one ask. An AE sends them, since there is no SDR team, so they are written in an AE's voice. All copy went through humanizer. Merge fields are `{{first_name}}` and `{{sender_name}}`.

The full multi-touch sequence for stablecoin reserve change is in `docs/sequences/`. Each of the other emails is the Day 1 touch of its trigger's sequence.

Before any send, check the CRM. If the account is already a customer or has an open opportunity, don't send. Route it to the owner instead.

---

## 1. Invesco: Head of AML / fund compliance

Signal: IROXX stablecoin reserve fund launched, Nov 17, 2026 ([Blockonomi](https://blockonomi.com/stablecoin-issuers-get-new-treasury-fund-from-invesco-under-genius-act-rules/)). This is Day 1 of the full sequence in `docs/sequences/stablecoin-reserve-change.md`.

**Subject:** IROXX and your issuer investors
**Subject (A/B):** Who's behind the wallets in IROXX

{{first_name}},

IROXX went live on November 17, and its investors will be stablecoin issuers moving reserves in before the GENIUS Act takes effect on January 18.

Each of those issuers has an onchain history: the wallets it mints from, and where its coin ends up. Knowing your investor now includes that.

How is your team reviewing issuer wallets today?

If it's useful, I can run one sample issuer through Chainalysis and send you what we see.

{{sender_name}}

---

## 2. SoFi Technologies: BSA/AML Officer, SoFi Bank N.A.

Signal: SoFiUSD went live on Polygon, Nov 12, 2026 ([The Block](https://theblock.co/news/ecosystems/2026-11-12-sofiusd-goes-live-on-polygon-as-bank-issued-stablecoin-expands-reach-438542)).

**Subject:** SoFiUSD on Polygon

{{first_name}},

SoFiUSD went live on Polygon on November 12. It now moves on three chains, and most of that movement happens between wallets the bank never onboarded.

How is your team covering Polygon transfers? Are they under the same monitoring you set up for Ethereum and Solana?

Chainalysis monitors stablecoin transfers across chains for issuers. I can show you what SoFiUSD activity on Polygon looks like from our data.

Could we find 20 minutes before the GENIUS Act takes effect on January 18?

{{sender_name}}

---

## 3. Agora: Chief Compliance Officer

Signal: OCC preliminary conditional approval for Agora National Trust Bank, Sep 18, 2026 ([American Banker](https://www.americanbanker.com/news/occ-approves-trust-charters-for-bastion-agora-and-catena)).

**Subject:** AUSD moving onshore

Hi {{first_name}},

Agora's OCC decision letter says AUSD issuance will move from Agora Bermuda to the new national trust bank. After that move, AUSD falls under the OCC's GENIUS rule, which takes effect January 18.

Your examiners will ask how the bank monitors AUSD after it leaves the mint. Chainalysis does that monitoring for stablecoin issuers today.

Would it help to see how other issuers have set it up before your bank opens?

{{sender_name}}

---

## 4. Bastion: Chief Compliance Officer

Signal: OCC conditional approval to convert to a national trust bank, Sep 18, 2026 ([American Banker](https://www.americanbanker.com/news/occ-approves-trust-charters-for-bastion-agora-and-catena)).

**Subject:** One more token per client

{{first_name}},

Bastion issues stablecoins for companies like Sony Bank, so every new client brings a new token with its own holders. Once your conversion to a national trust bank is final, the OCC examines how you monitor all of them.

Chainalysis monitors transfers for issuers across each token they mint.

Are you building that coverage in-house, or planning to buy it?

{{sender_name}}

---

## 5. Western Union: Head of Financial Crimes Compliance

Signal: Bitso listed USDPT for peso trading in Mexico, Oct 13, 2026 ([Crypto Briefing](https://cryptobriefing.com/bitso-lists-western-union-usdpt-stablecoin-mexico/)).

**Subject:** USDPT in Mexico

{{first_name}},

Bitso began selling USDPT for pesos on October 13, and your agents with Bitso Business accounts can convert it there. Part of the Mexico corridor now runs through an exchange, where a holder can send USDPT to any wallet.

I have two questions:

- Who reviews USDPT that leaves Bitso for unhosted wallets?
- How are scam payments caught before they're cashed out?

Chainalysis covers the first with KYT and the second with Alterya. Is a short call worth it?

{{sender_name}}

---

## 6. Fiserv: Head of Embedded Finance and Digital Assets

Signal: digital asset platform live with financial institution clients, Oct 1, 2026 ([Fiserv release](https://finviz.com/news/397721/fiserv-digital-asset-platform-goes-live-with-financial-institution-clients-advancing-stablecoin-powered-banking-and-payments)). Call first, then send this as the follow-up.

**Subject:** Roughrider Coin and the next issuers

Hi {{first_name}},

Congrats on taking the digital asset platform live with Bank of North Dakota. Roughrider Coin gives about 90 banks and credit unions there a way to settle on Solana.

Every bank that joins will need transfer screening its examiners accept. Fiserv could provide that inside the platform, so each bank wouldn't have to buy it separately.

Chainalysis already screens stablecoin activity for banks. Are you open to a call about building it into the platform before more issuers launch?

{{sender_name}}
