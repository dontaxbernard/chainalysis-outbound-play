import { test } from "node:test";
import assert from "node:assert/strict";
import { timingScore, tierFor, rescan, route, summarize } from "./engine.ts";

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
  const row = { tier: "HOT", queued_at: "2026-12-01T09:00", first_touch_at: "2026-12-01T20:00", outcome: "sent" };
  const s = summarize([row, { ...row, first_touch_at: "2026-12-03T09:00", outcome: "bad_rec", account_name: "X", reason: "wrong persona" }]);
  assert.equal(s.hot_sla_hit_rate, 0.5);
  assert.equal(s.seller_acceptance, 0.5);
  assert.equal(summarize(Array(50).fill(row)).stop_rule, "PAUSE and re-weight");
  assert.equal(summarize([]).hot_sla_hit_rate, null);
});
