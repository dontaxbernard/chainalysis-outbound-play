// Re-score data/accounts.csv as of today (or --as-of YYYY-MM-DD). Expired signals move to data/parked.csv.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { loadCsv } from "../lib/accounts.ts";
import { rescan } from "../lib/engine.ts";

const asOf = process.argv.includes("--as-of") ? process.argv[process.argv.indexOf("--as-of") + 1] : new Date().toISOString().slice(0, 10);
const header = readFileSync("data/accounts.csv", "utf8").split(/\r?\n/)[0].split(",");
const toCsv = (rows) => [header.join(","), ...rows.map((r) => header.map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n") + "\n";

const { active, parked } = rescan(loadCsv("accounts.csv"), asOf);
const prior = existsSync("data/parked.csv") ? loadCsv("parked.csv") : [];
writeFileSync("data/accounts.csv", toCsv(active));
if (parked.length || prior.length) writeFileSync("data/parked.csv", toCsv([...prior, ...parked]));
console.log(`As of ${asOf}: ${active.length} active, ${parked.length} newly parked${parked.length ? ` (${parked.map((r) => r.account_name).join(", ")})` : ""}.`);
