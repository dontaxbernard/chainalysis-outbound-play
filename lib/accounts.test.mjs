// Run: npm test. Guards the evidence rules the sellers rely on.
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadAccounts } from "./accounts.ts";
import { tierFor, WINDOW_DAYS } from "./engine.ts";

test("every account is sourced, dated, in-window and scored consistently", () => {
  const rows = loadAccounts();
  assert.ok(rows.length > 0);
  for (const a of rows) {
    assert.match(a.signal_source, /^https:\/\//, a.account_name);
    assert.match(a.signal_date, /^\d{4}-\d{2}-\d{2}$/, a.account_name);
    assert.ok(Number(a.signal_age_days) <= WINDOW_DAYS, `${a.account_name} signal older than 90 days`);
    assert.notEqual(a.confidence, "Assumption", a.account_name);
    const sum = [a.fit, a.timing, a.access, a.intent].map(Number).reduce((x, y) => x + y);
    assert.equal(Number(a.composite), sum, a.account_name);
    assert.equal(a.playbook_tier, tierFor(sum), a.account_name);
  }
});
