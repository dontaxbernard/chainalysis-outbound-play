import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { detectColumns, scoreDataset } from "./dataset.ts";

// Minimal CSV read for the fixture (no quoted commas in it).
const [h, ...lines] = readFileSync(new URL("../data/practice/practice-dataset.csv", import.meta.url), "utf8").trim().split("\n");
const headers = h.split(",");
const rows = lines.map((l) => Object.fromEntries(l.split(",").map((v, i) => [headers[i], v])));

test("detects messy column names", () => {
  const c = detectColumns(headers);
  assert.equal(c.company, "Company Name");
  assert.equal(c.signal_date, "News Date");
  assert.equal(c.customer, "Customer");
});

test("practice dataset: evidence, customers, region and freshness gate Tier 1", () => {
  const { tier1, ranked, fallbacks } = scoreDataset(rows, "2026-12-15", { country: "United States" });
  const by = (n) => ranked.find((r) => r["Company Name"] === n);
  assert.equal(by("Practice Regional Bank").confidence, "Assumption"); // no source
  assert.match(by("Practice Exchange").action, /Route to account owner/);
  assert.match(by("Practice Remit").action, /outside this region/);
  assert.match(by("Practice Old Signal Bank").action, /older than 90 days/);
  assert.equal(by("Practice Trust Bank").confidence, "Verified"); // regulator source
  assert.equal(tier1[0]["Company Name"], "Practice Platform"); // fresh, core fit, demo request
  assert.ok(tier1.every((r) => r.confidence !== "Assumption"));
  assert.match(by("Practice SaaS").action, /outside the ICP/);
  assert.match(by("Practice Platform").action, /Sales leader alerted/);
  assert.ok(fallbacks.some((f) => f.startsWith('No "access"')));
});
