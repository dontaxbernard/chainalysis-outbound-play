# Signal Report: Invesco

**Scan date:** 2026-12-15
**Scanned by:** Signal Scanner v1.0.0 (90-day window, batch 2: reserve-change trigger)

## Company overview
Atlanta-based asset manager. Its Invesco Stablecoin Reserves Onchain Fund (IROXX) holds reserves for payment stablecoin issuers.

## Signals detected

| Signal type | Date | Source | Details |
|---|---|---|---|
| Product launch (stablecoin reserve change) | 2026-11-17 | [Blockonomi](https://blockonomi.com/stablecoin-issuers-get-new-treasury-fund-from-invesco-under-genius-act-rules/) | Launched IROXX, a GENIUS-compliant reserve fund for stablecoin issuers. It is the first publicly registered fund on Superstate's FundOS tokenization platform |
| Filing | 2026-11-13 | [edgeX / CoinTrust](https://pro.edgex.exchange/en-US/news/article/invesco-iroxx-tokenized-fund-stablecoin-reserves) | Prospectus dated Nov 13, 2026. Invesco first filed in June 2026 to add the fund |
| Regulation (market-wide) | 2026-10-21 | [Mayer Brown](https://www.mayerbrown.com/en/insights/publications/2026/11/occ-finalizes-genius-act-rulemaking) | OCC's final GENIUS rule. Issuers must hold qualifying reserves when the Act takes effect on Jan 18, 2027 |

**Not scanned yet:** hiring, leadership change.

## Scoring breakdown

| Dimension | Score | Rationale |
|---|---|---|
| Fit | 4 | Reserve holder (Segment 4). Chainalysis lists reserve holders and custodians as stablecoin risk management buyers. How an asset manager buys this is not yet confirmed |
| Timing | 4 | Signal is 28 days old, within the last 30 days |
| Access | 2 | Default. Needs your input |
| Intent | 2 | Default. Needs your input |
| **Composite** | **12/20** | |

## Tier: COLD (top of band)

## Recommended action
The fund's investors are stablecoin issuers, and its shares move onchain. Invesco has to know which issuers and which wallets it is taking in. Use sequence `docs/sequences/stablecoin-reserve-change.md`. Lead with the Head of AML for the funds business, and copy in the Global Head of Digital Assets as champion.
