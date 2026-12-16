# From built to executed by an AE

The JD lists working directly with Sales as a required skill. This page covers how the play reaches an AE and stays in use.

## What the AE gets for each account
In the CRM record, and on the account card in the app:
- **Why now**: one sentence, with the signal date and source link
- **Contacts**: named people from Clay, with their roles in the sequence (confirm the role before sending)
- **What to lead with**: the Chainalysis products that fit, from the approved proof list
- **Sequence**: the file in `docs/sequences/`, with Day 1 copy ready to send
- **Marketing touches**: what the account has already seen from the campaign

## Who gets it, and how fast

| Trigger | Goes to | SLA | If missed |
|---|---|---|---|
| Account turns WARM | Account owner, or the FI specialist / territory AE if there isn't one | Sequence Day 1 within 24h | After 7 days: manager alert and reassign |
| Account turns HOT | Owner, plus an alert to the sales leader | First touch within 4h | Sales leader reassigns the same day |
| Inbound demo request | CRM owner | 5 min | Sales leader alert |
| Reply to a sequence | CRM owner | 15 min | Manager alert |
| Customer or open opportunity | Account owner, as expansion | — | The outbound play never touches it |

## Keeping AEs bought in
- **Weekly 15 minutes with sales leaders.** Review the new WARM and HOT accounts, any SLA misses, and "bad rec" flags.
- **One click to flag a bad recommendation**, with a reason. Flags feed the monthly weight review (`npm run report`).
- **AEs edit their own copy.** The sequences are a starting point. Changes that improve results go back into the template.
- **A capacity cap.** No more than 3 new WARM accounts per AE per week. A play that floods sellers gets ignored.

## Where this lives in the code
- Routing rules: `lib/engine.ts` (`route`, `playFor`)
- Demo: `npm run route`
- Measurement: `npm run report`
