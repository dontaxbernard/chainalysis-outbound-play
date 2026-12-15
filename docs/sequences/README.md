# Outreach Sequences

Each sequence starts from a signal. Every file is a full multi-channel cadence you can run in Outreach today, and in Gong after the migration. All copy went through humanizer, and all of it is written for an AE to send.

| Trigger | File | Account(s) | Channels | Touches | Days |
|---|---|---|---|---|---|
| Stablecoin reserve change | [stablecoin-reserve-change.md](stablecoin-reserve-change.md) | Invesco | Email, LinkedIn, Phone | 5 | 13 |
| New chain launch | [new-chain-launch.md](new-chain-launch.md) | SoFi | Email, LinkedIn, Phone | 5 | 13 |
| Federal charter | [federal-charter.md](federal-charter.md) | Agora, Bastion | Email, LinkedIn, Phone | 5 | 13 |
| New corridor go-live | [corridor-go-live.md](corridor-go-live.md) | Western Union | Email, LinkedIn, Phone | 5 | 13 |
| Platform go-live | [platform-go-live.md](platform-go-live.md) | Fiserv | Phone, Email, LinkedIn | 5 | 13 |

## How to use
1. The Signal Scanner flags a signal (`docs/signals/`).
2. Check the CRM. Customers and open opportunities go to the account owner instead.
3. Open the sequence for that trigger and run it day by day. Day 1 copy for each account is in `emails.md`.
4. Log replies, meetings and "bad rec" flags in `data/dispositions.csv`. `npm run report` turns those logs into the weekly report and the weight review.
