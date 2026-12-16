// Score a dataset someone hands you (any reasonable column names) with the same rules as the play.
// Built for a timed take-home: detect columns, state fallbacks, score, rank, separate evidence from assumptions.
import { timingScore, tierFor, intentFrom, ageDays, playFor } from "./engine.ts";

type Row = Record<string, string>;

const SYNONYMS: Record<string, string[]> = {
  company: ["company", "company_name", "account", "account_name", "name", "organization"],
  domain: ["domain", "website", "company_domain", "url"],
  segment: ["segment", "industry", "vertical", "category", "sector", "description"],
  country: ["country", "hq_country", "hq", "location", "region"],
  signal: ["signal", "trigger", "event", "news", "notes", "recent_news"],
  signal_date: ["signal_date", "event_date", "date", "news_date"],
  source: ["source", "signal_source", "source_url", "link", "evidence"],
  customer: ["customer", "is_customer", "customer_status", "status", "crm_status"],
  engagement: ["engagement", "intent", "last_activity", "activity", "marketing_touches"],
  access: ["access", "relationship", "owner", "account_owner"],
};

export function detectColumns(headers: string[]): Record<string, string | null> {
  const norm = (h: string) => h.trim().toLowerCase().replace(/[\s-]+/g, "_");
  const out: Record<string, string | null> = {};
  for (const [field, names] of Object.entries(SYNONYMS)) {
    out[field] = headers.find((h) => names.includes(norm(h))) ?? null;
  }
  return out;
}

const STRONG = /stablecoin|issuer|trust bank|custod|reserve|digital asset/i;
const PARTIAL = /bank|payment|remittance|exchange|fintech|asset manag|psp|crypto/i;
const REGULATOR = /\.gov\b|occ\.|fdic\.|sec\.gov|federalregister|govinfo/i;
const TOUCH: [RegExp, string][] = [
  [/demo/i, "demo_request"],
  [/webinar/i, "webinar_registration"],
  [/download|checklist|click|visit/i, "ad_click"],
];

export function scoreDataset(rows: Row[], asOf: string, opts: { country?: string } = {}) {
  const col = detectColumns(Object.keys(rows[0] ?? {}));
  const get = (r: Row, f: string) => (col[f] ? (r[col[f]!] ?? "").trim() : "");
  const fallbacks = Object.entries(col)
    .filter(([, c]) => c === null)
    .map(([f]) => `No "${f}" column: ${FALLBACK[f]}`);

  const scored = rows.map((r) => {
    const reasons: string[] = [];
    const seg = `${get(r, "segment")} ${get(r, "signal")}`;
    const fit = STRONG.test(seg) ? 5 : PARTIAL.test(seg) ? 4 : 2;
    reasons.push(fit === 5 ? "core ICP match" : fit === 4 ? "adjacent ICP match" : "no ICP match");

    const date = get(r, "signal_date");
    const valid = /^\d{4}-\d{2}-\d{2}/.test(date) && !Number.isNaN(Date.parse(date));
    const age = valid ? ageDays(date.slice(0, 10), asOf) : null;
    const timing = age === null ? 2 : timingScore(age);

    const source = get(r, "source");
    const confidence = !get(r, "signal") || !source || !valid ? "Assumption" : REGULATOR.test(source) || (get(r, "domain") && source.includes(get(r, "domain"))) ? "Verified" : "Likely";

    const engagement = get(r, "engagement");
    const intent = intentFrom(TOUCH.filter(([re]) => re.test(engagement)).map(([, t]) => t));
    const accessRaw = Number(get(r, "access"));
    const access = accessRaw >= 1 && accessRaw <= 5 ? accessRaw : get(r, "access") ? 3 : 2;

    const composite = fit + timing + access + intent;
    const customer = /^(yes|true|customer|y|1|open opp)/i.test(get(r, "customer"));
    const outOfRegion = opts.country ? !new RegExp(opts.country, "i").test(get(r, "country")) : false;
    const action = customer
      ? "Route to account owner (expansion)"
      : outOfRegion
        ? "Park: outside this region's phase"
        : fit < 4
          ? "Drop: outside the ICP"
          : confidence === "Assumption"
          ? "Verify the signal before any outreach"
          : age !== null && age > 90
            ? "Park: signal older than 90 days"
            : playFor(tierFor(composite)).action;
    return {
      ...r,
      fit: String(fit),
      timing: String(timing),
      access: String(access),
      intent: String(intent),
      composite: String(composite),
      tier: tierFor(composite),
      confidence,
      signal_age_days: age === null ? "" : String(age),
      action,
      why: reasons.join("; "),
    };
  });

  const eligible = (r: Row) => !/^(Route|Park|Drop|Verify)/.test(r.action);
  const ranked = [...scored].sort(
    (a, b) => Number(eligible(b)) - Number(eligible(a)) || Number(b.composite) - Number(a.composite) || Number(a.signal_age_days || 999) - Number(b.signal_age_days || 999),
  );
  return { columns: col, fallbacks, ranked, tier1: ranked.filter(eligible).slice(0, 7) };
}

const FALLBACK: Record<string, string> = {
  company: "using the first column as the account name",
  domain: "source can't be matched to the company, so the best confidence is Likely",
  segment: "Fit read from the signal text only",
  country: "region filter skipped",
  signal: "every row is an Assumption until a signal is found (run the Claygent signal prompt)",
  signal_date: "Timing = 2 for every row",
  source: "every row is an Assumption until sourced",
  customer: "CRM check required before any send",
  engagement: "Intent = 2 (default) for every row",
  access: "Access = 2 (default) for every row",
};
