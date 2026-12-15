# Ideal Customer Profile: Stablecoin compliance, US (Phase 1)
> Generated with the ICP Architect skill. Last updated: 2026-12-15

Answers come from the Chainalysis job description, the Dec 14 interview and public sources. Anything still unconfirmed is labelled **Open**, so it can be asked about rather than guessed.

## Company overview
- **Product:** a blockchain data platform. For this play, the relevant products are Sentinel (who holds and moves a stablecoin), KYT (transaction monitoring), VASP Risking (counterparty risk), Reactor (tracing), Hexagate (smart contract security) and Alterya (fraud and scams). Source: Chainalysis stablecoin risk management page.
- **ACV range:** Open (not public; to ask Demand Gen or RevOps).
- **Sales cycle:** Open.
- **Key decision makers:** Chief Compliance Officer, BSA/AML Officer, Head of Digital Assets. These are the roles used in the play. The Director should confirm who actually signs.

## Discovery answers

| # | Question | Answer | Status |
|---|---|---|---|
| 1 | What does the product do? | Tells regulated firms who is on the other side of a crypto transaction, and how risky they are | Confirmed (public) |
| 2 | Best current customer | Known public customers in this space include BNY, Crypto.com and BVNK. Which one is "best" | Open |
| 3 | ACV | — | Open |
| 4 | Sales cycle | — | Open |
| 5 | Who signs | CCO or BSA/AML Officer, with the Head of Digital Assets as champion | To confirm |
| 6 | Trigger event | A regulatory deadline, or a new stablecoin surface: a new coin, chain, corridor, platform or charter | Confirmed by signal research |
| 7 | Old way | In-house review, or a competing vendor | To confirm per account |
| 8 | Cost of doing nothing | GENIUS Act obligations take effect Jan 18, 2027. A national bank or trust bank is examined on how it monitors its coin after issuance | Confirmed (OCC final rule Oct 21, 2026) |
| 9 | Unfair advantage | — | Open: use Chainalysis's own positioning, not mine |

## ICP segments (Phase 1: US)

| Field | Segment 1: Bank and trust-bank issuers | Segment 2: Issuance platforms | Segment 3: Distributors and payment companies | Segment 4: Reserve holders |
|---|---|---|---|---|
| Who | National banks and national trust banks that issue their own payment stablecoin | Firms that issue or run stablecoins for other institutions | Payment and remittance companies that distribute a stablecoin issued by someone else | Asset managers and custodians holding issuer reserves (e.g. GENIUS-aligned money market funds) |
| Examples in this play | SoFi, Agora | Bastion, Fiserv | Western Union | Invesco |
| Stage / size | Enterprise or regulated de novo | Growth to enterprise | Enterprise | Enterprise |
| Regulator | OCC (national banks and trust banks) | OCC (charter) or the issuing bank's regulator | Depends on the issuer and money transmitter licences | SEC (funds); bank regulator for custodians |
| Core problem | Monitoring the coin after it leaves the mint, to a standard examiners accept | Each new client brings a new token and new holders to monitor | Coins reach exchanges and wallets outside the company's own network | Their investors are stablecoin issuers, and onchain fund shares can move between wallets. They need to know which issuers and wallets they take on |
| Budget, sales cycle | Open | Open | Open | Open |
| Decision maker | CCO, BSA/AML Officer | CCO; Head of Digital Assets | Head of Financial Crimes Compliance | Head of AML or fund compliance; Global Head of Digital Assets as champion |

## Personas

### The exam-bound BSA Officer (Segments 1 and 2)
- **Title:** BSA/AML Officer or Chief Compliance Officer
- **Reports to:** Chief Risk Officer, or the CEO at a de novo trust bank
- **Context:** the bank issues, or is about to issue, a payment stablecoin under OCC supervision
- **Measured on:** clean exams, SAR quality and timeliness, no consent orders
- **Red flags:** vendors who overclaim, black-box risk scores they can't explain to an examiner
- **Language patterns:** Open. These should come from Gong calls, not be written by me. The phrases most likely to come up are "examiner expectations", "unhosted wallets" and "secondary market activity".

### The platform builder (Segments 2 and 3)
- **Title:** Head of Digital Assets, or Head of Embedded Finance and Digital Assets
- **Context:** owns the stablecoin product roadmap. Compliance is a launch dependency.
- **Measured on:** launches, issuers or clients onboarded, volume
- **Red flags:** anything that slows a launch

## Where they gather
Not run yet. The skill requires every community to be verified with a web search, and that comes in the next pass. Known events: Chainalysis Links (Chainalysis's own event).

## Buying signals

| # | Signal | Where to find it | Strength | Action |
|---|---|---|---|---|
| 1 | OCC or FDIC charter decision for a stablecoin issuer | OCC corporate decisions; FDIC press releases | Strong | Email the CCO within 24h of the CRM check |
| 2 | New stablecoin launched by a bank or fintech | Company newsroom, Business Wire, trade press | Strong | Email the BSA Officer |
| 3 | Existing stablecoin deployed to a new chain | Chain foundation announcements, The Block | Strong | Email the BSA Officer, naming the chain |
| 4 | Stablecoin listed on a new exchange or corridor | Exchange announcements, trade press | Strong | Email Financial Crimes |
| 5 | Issuance platform goes live with new institutions | Company release | Strong | Call the platform owner |
| 6 | GENIUS rule finalized or effective date approaching | OCC, FDIC, Treasury | Moderate (market-wide) | Demand Gen content and webinar; raises urgency on every row |
| 7 | Stablecoin reserve change: a reserve fund launches, or an issuer moves its reserves or custodian | Asset manager release, SEC prospectus, issuer attestation | Strong | Reserve-change sequence (`docs/sequences/stablecoin-reserve-change.md`) |
| 8 | Hiring a BSA/AML or digital-asset compliance role | Company careers pages | Moderate | Add to sequence |
| 9 | Inbound: demo request or webinar attendance from an ICP account | Chainalysis CRM and marketing automation | Strong (intent) | Route to owner within 5 min |

## Disqualifiers

| # | Criterion | Why | When to catch it |
|---|---|---|---|
| 1 | Already a customer, or has an open opportunity | Belongs with the account owner as expansion | CRM check before any send |
| 2 | Not US-based (Phase 1) | Regional rollout; parked for Phase 2+ | Account selection |
| 3 | Newest signal over 90 days old | No timing; goes to the watchlist | Signal Scanner |
| 4 | Evidence is an assumption only | Breaks the evidence rule | Signal Scanner |
| 5 | Tokenized deposits on a permissioned chain only | Chainalysis fit not confirmed | Account selection |

Still to ask the Director: other dealbreakers from the team's experience.

## Quick reference

| Segment | Decision maker | Trigger | First channel |
|---|---|---|---|
| Bank and trust-bank issuers | BSA/AML Officer, CCO | Charter decision, new chain | Email |
| Issuance platforms | CCO; Head of Digital Assets | Charter conversion, platform go-live | Call or email |
| Distributors and payments | Head of Financial Crimes Compliance | New corridor or exchange listing | Email |
| Reserve holders | Head of AML / fund compliance | Stablecoin reserve change | Email, then LinkedIn |

*Living document. Re-run the ICP Architect skill once the Open items are answered.*
