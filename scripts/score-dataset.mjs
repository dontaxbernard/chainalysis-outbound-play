// Take-home mode: node scripts/score-dataset.mjs <their.csv> [--country US] [--as-of YYYY-MM-DD]
// Writes out/scored.csv and out/summary.md. Reads any CSV; column names are detected.
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { loadCsv } from "../lib/accounts.ts";
import { scoreDataset } from "../lib/dataset.ts";

const file = process.argv[2];
if (!file) throw new Error("Usage: npm run score -- <file.csv> [--country US] [--as-of YYYY-MM-DD]");
const arg = (k) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : undefined);
const asOf = arg("--as-of") ?? new Date().toISOString().slice(0, 10);

// loadCsv reads from data/; accept any path by resolving relative to it.
const rows = loadCsv(path.relative(path.join(process.cwd(), "data"), path.resolve(file)));
const { columns, fallbacks, ranked, tier1 } = scoreDataset(rows, asOf, { country: arg("--country") });
const name = (r) => r[columns.company ?? Object.keys(r)[0]];

mkdirSync("out", { recursive: true });
const keys = Object.keys(ranked[0]);
const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
writeFileSync("out/scored.csv", [keys.map(q).join(","), ...ranked.map((r) => keys.map((k) => q(r[k])).join(","))].join("\n") + "\n");

const md = `# Scored dataset: ${path.basename(file)} (as of ${asOf})

**Columns detected:** ${Object.entries(columns).map(([f, c]) => `${f} = ${c ?? "none"}`).join("; ")}

**Fallbacks (state these in the README):**
${fallbacks.length ? fallbacks.map((f) => `- ${f}`).join("\n") : "- None. Every field was found."}

**Counts:** ${rows.length} rows | ${ranked.filter((r) => r.confidence === "Verified").length} Verified | ${ranked.filter((r) => r.confidence === "Likely").length} Likely | ${ranked.filter((r) => r.confidence === "Assumption").length} Assumption | ${ranked.filter((r) => r.action.startsWith("Route")).length} existing customers routed to owners

## Tier 1 (max 7: sourced, in window, not a customer)
| # | Account | Score | Tier | Confidence | Action | Why |
|---|---|---|---|---|---|---|
${tier1.map((r, i) => `| ${i + 1} | ${name(r)} | ${r.composite} | ${r.tier} | ${r.confidence} | ${r.action} | ${r.why} |`).join("\n")}

## Held back
${ranked.filter((r) => !tier1.includes(r)).map((r) => `- ${name(r)}: ${r.action} (${r.confidence})`).join("\n")}
`;
writeFileSync("out/summary.md", md);
console.log(md);
