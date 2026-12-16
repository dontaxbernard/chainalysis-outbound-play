// Pure scoring and routing rules. Single source for the app, scripts and tests.
// docs/agents/signal-engine/config.yaml mirrors these values.

export const WINDOW_DAYS = 90;
export const TIERS = { HOT: 17, WARM: 13, COLD: 9 } as const;
export const SLA = { hotHours: 4, warmHours: 24, inboundMinutes: 5, replyMinutes: 15 } as const;

// Campaign touches -> Intent (playbook 1-5 scale). An account's Intent is its highest touch.
export const INTENT_BY_TOUCH: Record<string, number> = {
  ad_click: 3,
  checklist_download: 3,
  webinar_registration: 4,
  webinar_attended: 4,
  readiness_check_request: 5,
  demo_request: 5,
};

export const touchesOf = (r: Record<string, string>) => (r.marketing_touches ?? "").split(";").map((t) => t.trim()).filter(Boolean);

export function intentFrom(touches: string[], base = 2): number {
  return Math.max(base, ...touches.map((t) => INTENT_BY_TOUCH[t] ?? 2));
}

// Who owns the account at each tier: growth marketing until intent shows up, then sellers.
export function playFor(tier: string) {
  if (tier === "HOT") return { owner: "Sales leader + AE", action: "Sales leader alerted; AE first touch", sla_hours: SLA.hotHours };
  if (tier === "WARM") return { owner: "AE", action: "Start the signal's sequence (Day 1)", sla_hours: SLA.warmHours };
  if (tier === "COLD") return { owner: "Growth marketing", action: "ABM air cover: LinkedIn ads, nurture, webinar invite. No seller outreach", sla_hours: null };
  return { owner: "Signal Scanner", action: "Re-scan in 90 days or on a new signal", sla_hours: null };
}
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
    const intent = intentFrom(touchesOf(r), Number(r.intent));
    const composite = Number(r.fit) + timing + Number(r.access) + intent;
    return { ...r, signal_age_days: String(age), timing: String(timing), intent: String(intent), composite: String(composite), playbook_tier: tierFor(composite) };
  });
  const active = scored
    .filter((r) => Number(r.signal_age_days) <= WINDOW_DAYS)
    .sort((a, b) => Number(b.composite) - Number(a.composite) || Number(a.signal_age_days) - Number(b.signal_age_days))
    .map((r, i) => ({ ...r, rank: String(i + 1) }));
  const parked = scored.filter((r) => Number(r.signal_age_days) > WINDOW_DAYS).map((r) => ({ ...r, rank: "", playbook_tier: "PARK" }));
  return { active, parked };
}

export type Lead = {
  domain: string;
  company: string;
  kind: "inbound" | "reply" | "touch";
  touch?: string; // a campaign touch, e.g. webinar_registration or demo_request
  segment?: string;
  crm_owner?: string;
  crm_status?: string;
};

// Routing from the README: owner first, then segment. Scored accounts jump the queue and are re-tiered with the new touch.
export function route(lead: Lead, accounts: Row[]) {
  const scored = accounts.find((a) => a.domain === lead.domain);
  const bank = /bank|trust|reserve|asset manag|custod/i.test(lead.segment ?? scored?.segment ?? "");
  const to = lead.crm_owner ? `${lead.crm_owner} (CRM owner)` : bank ? "FI specialist" : "Territory AE (US)";
  const expansion = lead.crm_status === "customer" || lead.crm_status === "open opp";

  let tier: string | null = null;
  let composite: number | null = null;
  if (scored) {
    const intent = intentFrom([...touchesOf(scored), ...(lead.touch ? [lead.touch] : [])], Number(scored.intent));
    composite = Number(scored.fit) + Number(scored.timing) + Number(scored.access) + intent;
    tier = tierFor(composite);
  }
  const play = tier ? playFor(tier) : null;
  const inbound = lead.kind !== "touch";
  const alert = !expansion && (tier === "HOT" || lead.touch === "demo_request");

  return {
    company: lead.company,
    to: play && !inbound && tier === "COLD" ? "Growth marketing (no seller yet)" : to,
    sla_minutes: lead.kind === "reply" ? SLA.replyMinutes : inbound ? SLA.inboundMinutes : play?.sla_hours ? play.sla_hours * 60 : null,
    priority: !inbound ? "campaign touch" : scored ? "skip queue: scored Tier 1 account" : "standard",
    motion: expansion ? "expansion via owner" : "new business",
    tier: tier ? `${scored!.playbook_tier} -> ${tier} (${composite}/20)` : "not scored",
    next_action: lead.touch === "demo_request" ? "Owner answers the demo request now; sales leader alerted" : play?.action ?? "Standard inbound qualification",
    sales_leader_alert: alert
      ? `Hot lead: ${lead.company}. Signal: ${scored?.signal ?? "inbound demo request"} Score ${composite ?? "n/a"}/20. Next: ${scored?.sequence ?? "qualify"}. Owner: ${to}.`
      : null,
    brief: scored ? { why_now: scored.why_now, signal: scored.signal, sequence: scored.sequence } : null,
  };
}

// Weekly report numbers from logged dispositions: seller activity plus the Demand Gen funnel.
export function summarize(d: Row[]) {
  const touched = d.filter((r) => r.first_touch_at);
  const hours = (r: Row) => (Date.parse(r.first_touch_at) - Date.parse(r.queued_at)) / 3_600_000;
  const hot = touched.filter((r) => r.tier === "HOT");
  const inSla = hot.filter((r) => hours(r) <= SLA.hotHours);
  const bad = d.filter((r) => r.outcome === "bad_rec");
  const meetings = d.filter((r) => r.outcome === "meeting" || r.outcome === "opp");
  const opps = d.filter((r) => r.outcome === "opp");
  const rate = touched.length ? meetings.length / touched.length : 0;
  const speeds = hot.map(hours).sort((a, b) => a - b);
  const fromCold = [...new Set(d.filter((r) => r.from_tier === "COLD").map((r) => r.account_name))];
  const warmed = [...new Set(d.filter((r) => r.from_tier === "COLD" && (r.tier === "WARM" || r.tier === "HOT")).map((r) => r.account_name))];
  const by = (key: string) =>
    Object.fromEntries([...new Set(meetings.map((r) => r[key]))].map((k) => [k, meetings.filter((r) => r[key] === k).length]));
  return {
    recommendations: d.length,
    touched: touched.length,
    hot_sla_hit_rate: hot.length ? inSla.length / hot.length : null,
    speed_to_lead_median_hours: speeds.length ? (speeds[Math.floor((speeds.length - 1) / 2)] + speeds[Math.ceil((speeds.length - 1) / 2)]) / 2 : null,
    seller_acceptance: d.length ? 1 - bad.length / d.length : null,
    cold_to_warm_rate: fromCold.length ? warmed.length / fromCold.length : null,
    meetings: meetings.length,
    opportunities: opps.length,
    pipeline_usd: opps.reduce((sum, r) => sum + Number(r.opp_value || 0), 0),
    meeting_rate: rate,
    meetings_by_tier: by("tier"),
    meetings_by_signal: by("signal_type"),
    bad_rec_reasons: bad.map((r) => `${r.account_name}: ${r.reason}`),
    stop_rule: touched.length >= STOP_RULE.touches && rate < STOP_RULE.minMeetingRate ? "PAUSE and re-weight" : "continue",
  };
}
