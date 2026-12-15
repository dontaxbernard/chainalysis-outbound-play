// Weekly report from data/dispositions.csv -> docs/pipeline/weekly-report.md
import { writeFileSync } from "node:fs";
import { loadCsv } from "../lib/accounts.ts";
import { summarize } from "../lib/engine.ts";

const d = loadCsv("dispositions.csv");
const s = summarize(d);
const pct = (x) => (x === null ? "no data yet" : `${Math.round(x * 100)}%`);
const md = `# Weekly GTM report

Generated ${new Date().toISOString().slice(0, 10)} from \`data/dispositions.csv\` (${d.length} rows).

| Metric | Value |
|---|---|
| Recommendations logged | ${s.recommendations} |
| Accounts touched | ${s.touched} |
| HOT first touch within 24h | ${pct(s.hot_sla_hit_rate)} |
| Seller acceptance (not flagged "bad rec") | ${pct(s.seller_acceptance)} |
| Meetings | ${s.meetings} (${pct(s.touched ? s.meeting_rate : null)} of touched) |
| Stop rule | ${s.stop_rule} |

Meetings by tier: ${JSON.stringify(s.meetings_by_tier)}
Meetings by signal type: ${JSON.stringify(s.meetings_by_signal)}

## "Bad rec" reasons (feed the monthly weight review)
${s.bad_rec_reasons.length ? s.bad_rec_reasons.map((r) => `- ${r}`).join("\n") : "- None logged yet."}
`;
writeFileSync("docs/pipeline/weekly-report.md", md);
console.log(md);
