# Run-of-show: walkthrough with the Director of Demand Gen (15 min)

**Setup:**
- Open the live URL. Run `npx vercel --prod` from your machine first. As a fallback, run `npm run dev`.
- Open one terminal in the repo.
- Keep `docs/campaign/genius-readiness-brief.md` and `docs/content/content-plan.md` open in tabs.

| Min | Show | Say |
|---|---|---|
| 0–2 | Live page, both sections | "This is the system behind one regional play. Accounts sit in a monitoring pool owned by growth marketing until they show intent. Then they move to the seller queue." |
| 2–5 | Invesco row expanded | "Signal: Invesco launched IROXX, a GENIUS-compliant reserve fund, on Nov 17. Score 12, which is COLD. Fit and timing are strong, but nobody there is engaging yet. Here are the contacts from Clay, what to lead with, and the sequence." |
| 5–8 | `docs/campaign/genius-readiness-brief.md` | "GENIUS takes effect January 18. The campaign is LinkedIn ABM, a checklist, a Jan 13 webinar and nurture. Each touch has a set Intent value. For Invesco, one checklist download makes it WARM." |
| 8–10 | Terminal: `npm run route` | "Invesco downloads the checklist and moves from COLD to WARM, so the AE starts the reserve-change sequence within 24 hours. SoFi requests a demo and the sales leader is alerted, with the owner on it in 5 minutes. A Western Union ad click alone keeps the account with marketing." |
| 10–12 | `docs/content/content-plan.md`, then one sequence | "Every asset a sequence offers is on this list with an owner and a date. The checklist and nurture emails are drafted. If an asset isn't ready, the step offers a walkthrough call instead. The message is the same on calls, LinkedIn and email." |
| 12–14 | Terminal: `npm run report:demo` | "These are the numbers your team runs on: COLD to WARM, meetings, opportunities, pipeline and speed to lead. This is sample data to show the structure. The real report fills in as sellers log activity." |
| 14–15 | `config.yaml`, `docs/gong-mapping.md` | "This is one region. The same engine turns on LatAm, then UK/EU, then APAC, each after it passes its stop rule. For Gong, the CRM stays the source of truth because Outreach and Gong don't sync sequences or email." |

## Likely questions

| She asks | You answer |
|---|---|
| "What creates intent?" | "The GENIUS readiness campaign: ABM ads, the checklist, the Jan 13 webinar and nurture. Each touch sets the Intent score, and the router hands the account to an AE once it's WARM." |
| "Where's the content?" | "The content plan lists every asset with an owner and date. The checklist and nurture emails are drafted. The data reads are mine to template, and a solutions engineer runs them." |
| "How does this tie to my pipeline numbers?" | "The report tracks COLD to WARM, meetings, opportunities, pipeline and speed to lead. Today it runs on sample data. With real activity it fills in on its own." |
| "Why is everything COLD?" | "Because I only score what I can prove. Fit and timing are real. Intent and access come from your data and your campaign, and that's where this hands off to your team." |
| "What about Gong?" | "Outreach and Gong don't sync sequences or email activity, so the CRM holds the play's fields and the sequences get rebuilt as Gong Engage flows. The migration steps are in the doc." |
| "How do you avoid hitting customers?" | "Every send starts with a CRM check. Customers and open opportunities go to the owner as expansion. Likely customers are already excluded." |
| "What if growth marketing can't support this?" | "Then COLD accounts stay cold, and it becomes signal-only outbound with lower volume. The README says so." |
| "What if we give you our data and an hour?" | "I'd run the same rules on your file. `npm run score` detects the columns, states the fallbacks, holds back anything unsourced and gives me Tier 1 in minutes. Then I spend the hour on judgment: 3–5 accounts, 2–3 emails, the AE handoff and my assumptions." |
| "What would you do in the first 30 days?" | "Connect this to the real CRM and intent data, run the campaign on the US list, and set baselines. Then adjust the weights from real meetings before turning on LatAm." |
