import { readFileSync } from "node:fs";
import path from "node:path";

export type Account = {
  rank: string;
  account_name: string;
  domain: string;
  hq: string;
  segment: string;
  signal_type: string;
  signal: string;
  signal_date: string;
  signal_age_days: string; // shortcut: counted to 2026-12-15, recompute on each Signal Scanner re-scan
  signal_source: string;
  confidence: "Verified" | "Likely" | "Assumption";
  customer_status: string;
  fit: string;
  timing: string;
  access: string;
  intent: string;
  marketing_touches: string;
  composite: string;
  playbook_tier: "HOT" | "WARM" | "COLD" | "PARK";
  why_now: string;
  persona: string;
  chainalysis_fit: string;
  recommended_action: string;
  sla_hours: string;
  sequence: string;
  if_no_one_acts: string;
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

export function loadCsv(file: string): Record<string, string>[] {
  const text = readFileSync(path.join(process.cwd(), "data", file), "utf8");
  const [header, ...body] = parseCsv(text);
  return body.map((cells) => {
    const obj: Record<string, string> = {};
    header.forEach((key, i) => (obj[key] = (cells[i] ?? "").trim()));
    return obj;
  });
}

export const loadAccounts = () => loadCsv("accounts.csv") as unknown as Account[];
