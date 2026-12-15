// Simulated router: node scripts/route.mjs data/sample-inbound.json
import { readFileSync } from "node:fs";
import { loadAccounts } from "../lib/accounts.ts";
import { route } from "../lib/engine.ts";

const leads = JSON.parse(readFileSync(process.argv[2] ?? "data/sample-inbound.json", "utf8"));
const accounts = loadAccounts();
for (const lead of leads) console.log(JSON.stringify(route(lead, accounts), null, 2));
