// Pure scoring and routing rules. Single source for the app, scripts and tests.
// docs/agents/signal-engine/config.yaml mirrors these values.

export const WINDOW_DAYS = 90;
export const TIERS = { HOT: 17, WARM: 13, COLD: 9 } as const;
export const SLA = { hotHours: 24, inboundMinutes: 5, replyMinutes: 15 } as const;
export const STOP_RULE = { touches: 50, minMeetingRate: 0.02 } as const;

export function ageDays(signalDate: string, asOf: string): number {
  return Math.round((Date.parse(asOf) - Date.parse(signalDate)) / 86_400_000);
}

export function timingScore(age: number): number {
  return age <= 7 ? 5 : age <= 30 ? 4 : age <= WINDOW_DAYS ? 3 : 2;
}

export function tierFor(composite: number): "HOT" | "WARM" | "COLD" | "PARK" {
  return composite >= TIERS.HOT ? "HOT" : composite >= TIERS.WARM ? "WARM" : composite >= TIERS.COLD ? "COLD" : "PARK";
}

type Row = Record<string, string>;

// Re-score every row as of a date. Rows past the window move to `parked`.
export function rescan(rows: Row[], asOf: string): { active: Row[]; parked: Row[] } {
  const scored = rows.map((r) => {
    const age = ageDays(r.signal_date, asOf);
    const timing = timingScore(age);
    const composite = Number(r.fit) + timing + Number(r.access) + Number(r.intent);
    return { ...r, signal_age_days: String(age), timing: String(timing), composite: String(composite), playbook_tier: tierFor(composite) };
  });
  const active = scored
    .filter((r) => Number(r.signal_age_days) <= WINDOW_DAYS)
    .sort((a, b) => Number(b.composite) - Number(a.composite) || Number(a.signal_age_days) - Number(b.signal_age_days))
    .map((r, i) => ({ ...r, rank: String(i + 1) }));
  const parked = scored.filter((r) => Number(r.signal_age_days) > WINDOW_DAYS).map((r) => ({ ...r, rank: "", playbook_tier: "PARK" }));
  return { active, parked };
}

export type Lead = { domain: string; company: string; kind: "inbound" | "reply"; segment?: string; crm_owner?: string; crm_status?: string };

// Inbound and reply routing from the README: owner first, then segment, scored accounts jump the queue.
export function route(lead: Lead, accounts: Row[]) {
  const scored = accounts.find((a) => a.domain === lead.domain);
  const slaMinutes = lead.kind === "reply" ? SLA.replyMinutes : SLA.inboundMinutes;
  const bank = /bank|trust|reserve|asset manag|custod/i.test(lead.segment ?? scored?.segment ?? "");
  const to = lead.crm_owner
    ? `${lead.crm_owner} (CRM owner)`
    : bank
      ? "FI specialist"
      : "Territory AE (US)";
  return {
    company: lead.company,
    to,
    sla_minutes: slaMinutes,
    priority: scored ? "skip queue: scored Tier 1 account" : "standard",
    motion: lead.crm_status === "customer" || lead.crm_status === "open opp" ? "expansion via owner" : "new business",
    brief: scored ? { why_now: scored.why_now, signal: scored.signal, sequence: scored.sequence } : null,
  };
}

// Weekly report numbers from logged dispositions.
export function summarize(d: Row[]) {
  const touched = d.filter((r) => r.first_touch_at);
  const hot = touched.filter((r) => r.tier === "HOT");
  const inSla = hot.filter((r) => (Date.parse(r.first_touch_at) - Date.parse(r.queued_at)) / 3_600_000 <= SLA.hotHours);
  const recs = d.length;
  const bad = d.filter((r) => r.outcome === "bad_rec");
  const meetings = d.filter((r) => r.outcome === "meeting");
  const rate = touched.length ? meetings.length / touched.length : 0;
  const by = (key: string) =>
    Object.fromEntries([...new Set(meetings.map((r) => r[key]))].map((k) => [k, meetings.filter((r) => r[key] === k).length]));
  return {
    recommendations: recs,
    touched: touched.length,
    hot_sla_hit_rate: hot.length ? inSla.length / hot.length : null,
    seller_acceptance: recs ? 1 - bad.length / recs : null,
    meetings: meetings.length,
    meeting_rate: rate,
    meetings_by_tier: by("tier"),
    meetings_by_signal: by("signal_type"),
    bad_rec_reasons: bad.map((r) => `${r.account_name}: ${r.reason}`),
    stop_rule: touched.length >= STOP_RULE.touches && rate < STOP_RULE.minMeetingRate ? "PAUSE and re-weight" : "continue",
  };
}
