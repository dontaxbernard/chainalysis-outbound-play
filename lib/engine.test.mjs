import { test } from "node:test";
import assert from "node:assert/strict";
import { timingScore, tierFor, rescan, route, summarize, intentFrom } from "./engine.ts";

test("timing and tier boundaries match the playbook", () => {
  assert.deepEqual([7, 8, 30, 31, 90, 91].map(timingScore), [5, 4, 4, 3, 3, 2]);
  assert.deepEqual([17, 16, 13, 12, 9, 8].map(tierFor), ["HOT", "WARM", "WARM", "COLD", "COLD", "PARK"]);
});

test("rescan re-ranks and parks expired signals", () => {
  const base = { fit: "5", access: "2", intent: "2" };
  const { active, parked } = rescan(
    [
      { ...base, account_name: "Old", signal_date: "2026-09-01" },
      { ...base, account_name: "New", signal_date: "2026-12-10" },
    ],
    "2026-12-15",
  );
  assert.deepEqual(active.map((r) => [r.account_name, r.rank, r.composite, r.playbook_tier]), [["New", "1", "14", "WARM"]]);
  assert.equal(parked[0].account_name, "Old");
});

test("router: owner first, then segment, scored accounts jump the queue", () => {
  const accounts = [{ domain: "a.com", segment: "1 Bank and trust-bank issuers", why_now: "x", signal: "y", sequence: "z" }];
  assert.equal(route({ domain: "a.com", company: "A", kind: "inbound" }, accounts).to, "FI specialist");
  assert.match(route({ domain: "a.com", company: "A", kind: "inbound" }, accounts).priority, /skip queue/);
  assert.equal(route({ domain: "b.com", company: "B", kind: "inbound", segment: "payments" }, accounts).to, "Territory AE (US)");
  assert.equal(route({ domain: "b.com", company: "B", kind: "reply", crm_owner: "Dana" }, accounts).sla_minutes, 15);
  assert.equal(route({ domain: "b.com", company: "B", kind: "inbound", crm_status: "customer" }, accounts).motion, "expansion via owner");
});

test("report: SLA, acceptance and stop rule", () => {
  const row = { tier: "HOT", queued_at: "2026-12-01T09:00", first_touch_at: "2026-12-01T12:00", outcome: "sent" };
  const s = summarize([row, { ...row, first_touch_at: "2026-12-03T09:00", outcome: "bad_rec", account_name: "X", reason: "wrong persona" }]);
  assert.equal(s.hot_sla_hit_rate, 0.5);
  assert.equal(s.seller_acceptance, 0.5);
  assert.equal(summarize(Array(50).fill(row)).stop_rule, "PAUSE and re-weight");
  assert.equal(summarize([]).hot_sla_hit_rate, null);
  const f = summarize([
    { ...row, account_name: "A", from_tier: "COLD", outcome: "opp", opp_value: "100" },
    { ...row, account_name: "B", from_tier: "COLD", tier: "COLD", first_touch_at: "", outcome: "sent" },
  ]);
  assert.deepEqual([f.meetings, f.opportunities, f.pipeline_usd, f.cold_to_warm_rate, f.speed_to_lead_median_hours], [1, 1, 100, 0.5, 3]);
});

test("campaign touches raise Intent and hand off from marketing to sellers", () => {
  assert.equal(intentFrom([]), 2);
  assert.equal(intentFrom(["ad_click", "webinar_registration"]), 4);
  const acct = { domain: "a.com", segment: "4 Reserve holders", fit: "4", timing: "4", access: "2", intent: "2", playbook_tier: "COLD", marketing_touches: "" };
  const warm = route({ domain: "a.com", company: "A", kind: "touch", touch: "checklist_download" }, [acct]);
  assert.match(warm.tier, /-> WARM \(13\/20\)/);
  assert.equal(warm.sla_minutes, 24 * 60);
  assert.equal(warm.sales_leader_alert, null);
  const cold = route({ domain: "a.com", company: "A", kind: "touch", touch: "ad_click" }, [{ ...acct, fit: "3" }]);
  assert.equal(cold.to, "Growth marketing (no seller yet)");
  const demo = route({ domain: "a.com", company: "A", kind: "inbound", touch: "demo_request" }, [acct]);
  assert.match(demo.sales_leader_alert, /^Hot lead: A/);
  assert.equal(demo.sla_minutes, 5);
});
