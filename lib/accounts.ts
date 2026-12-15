import { readFileSync } from "node:fs";
import path from "node:path";

export type Account = {
  account_name: string;
  domain: string;
  region: string;
  segment: string;
  stablecoin_role: string;
  play_name: string;
  signal: string;
  signal_date: string;
  signal_source: string;
  confidence: "Verified" | "Likely" | "Assumption";
  tier: string;
  causal_logic: string;
  persona: string;
  recommended_action: "Email" | "LinkedIn" | "Call" | "Wait";
  sla_hours: string;
  email_ref: string;
  next_step: string;
};

// Minimal RFC 4180 parser: handles quoted fields, escaped quotes and commas.
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        inQuotes = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((v) => v !== "")) rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

export function loadAccounts(): Account[] {
  const text = readFileSync(path.join(process.cwd(), "data", "accounts.csv"), "utf8");
  const [header, ...body] = parseCsv(text);
  return body.map((cells) => {
    const obj: Record<string, string> = {};
    header.forEach((key, i) => (obj[key] = (cells[i] ?? "").trim()));
    return obj as unknown as Account;
  });
}
