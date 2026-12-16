// Weekly report from data/dispositions.csv -> docs/pipeline/weekly-report.md
// --demo reads data/sample-dispositions.csv (fictional accounts) -> docs/pipeline/weekly-report-SAMPLE.md
import { writeFileSync } from "node:fs";
import { loadCsv } from "../lib/accounts.ts";
import { summarize } from "../lib/engine.ts";

const demo = process.argv.includes("--demo");
const d = loadCsv(demo ? "sample-dispositions.csv" : "dispositions.csv");
const s = summarize(d);
const pct = (x) => (x === null ? "no data yet" : `${Math.round(x * 100)}%`);
const num = (x, unit = "") => (x === null ? "no data yet" : `${Math.round(x * 10) / 10}${unit}`);
const md = `# Weekly GTM report${demo ? " [SAMPLE DATA]" : ""}

${demo ? "> **SAMPLE DATA.** These are fictional accounts that show the report's structure. They are not real activity. The real report is `npm run report`.\n\n" : ""}Generated ${new Date().toISOString().slice(0, 10)} from \`data/${demo ? "sample-" : ""}dispositions.csv\` (${d.length} rows).

## Demand Gen funnel
| Stage | Value |
|---|---|
| Accounts moved COLD -> WARM/HOT by the campaign | ${pct(s.cold_to_warm_rate)} |
| Accounts touched by sellers | ${s.touched} |
| Meetings booked | ${s.meetings} (${pct(s.touched ? s.meeting_rate : null)} of touched) |
| Opportunities created | ${s.opportunities} |
| Pipeline | $${s.pipeline_usd.toLocaleString("en-US")} |
| Speed to lead, HOT (median) | ${num(s.speed_to_lead_median_hours, " h")} |

## Seller follow-through
| Metric | Value |
|---|---|
| HOT first touch within SLA (4h) | ${pct(s.hot_sla_hit_rate)} |
| Seller acceptance (not flagged "bad rec") | ${pct(s.seller_acceptance)} |
| Stop rule (under 2% meetings after 50 touches) | ${s.stop_rule} |

Meetings by tier: ${JSON.stringify(s.meetings_by_tier)}
Meetings by signal type: ${JSON.stringify(s.meetings_by_signal)}

## "Bad rec" reasons (feed the monthly weight review)
${s.bad_rec_reasons.length ? s.bad_rec_reasons.map((r) => `- ${r}`).join("\n") : "- None logged yet."}
`;
writeFileSync(`docs/pipeline/weekly-report${demo ? "-SAMPLE" : ""}.md`, md);
console.log(md);
