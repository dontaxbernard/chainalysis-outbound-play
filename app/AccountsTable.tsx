"use client";

import { Fragment, useMemo, useState } from "react";
import type { Account } from "@/lib/accounts";

const CONFIDENCE_ORDER = { Verified: 0, Likely: 1, Assumption: 2 } as const;
const ACTION_ORDER = { Email: 0, Call: 1, LinkedIn: 2, Wait: 3 } as const;
const TIER_ORDER: Record<string, number> = { "Tier 1": 0, "Tier 2": 1, "Existing customer": 2 };

const CONFIDENCE_STYLE: Record<string, string> = {
  Verified: "bg-green-100 text-green-900 ring-green-300",
  Likely: "bg-yellow-100 text-yellow-900 ring-yellow-300",
  Assumption: "bg-red-100 text-red-900 ring-red-300",
};

type SortKey = "tier" | "confidence" | "recommended_action";
const FILTERS = ["All", "Tier 1", "Tier 2", "Existing customer"] as const;

export default function AccountsTable({ accounts }: { accounts: Account[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("tier");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<string | null>(null);

  const rows = useMemo(() => {
    const rank = (a: Account) => {
      if (sortKey === "confidence") return CONFIDENCE_ORDER[a.confidence] ?? 9;
      if (sortKey === "recommended_action") return ACTION_ORDER[a.recommended_action] ?? 9;
      return TIER_ORDER[a.tier] ?? 9;
    };
    return accounts
      .filter((a) => filter === "All" || a.tier === filter)
      .map((a, i) => ({ a, i }))
      .sort((x, y) => rank(x.a) - rank(y.a) || x.i - y.i)
      .map(({ a }) => a);
  }, [accounts, sortKey, filter]);

  const sortButton = (key: SortKey, label: string) => (
    <button
      type="button"
      onClick={() => setSortKey(key)}
      className={`rounded-md px-3 py-2 text-sm font-medium ring-1 ${
        sortKey === key ? "bg-zinc-900 text-white ring-zinc-900" : "bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-50"
      }`}
      aria-pressed={sortKey === key}
    >
      {label}
    </button>
  );

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-zinc-500">Show</span>
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-md px-3 py-2 text-sm font-medium ring-1 ${
              filter === f ? "bg-blue-800 text-white ring-blue-800" : "bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-50"
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto mr-1 text-sm text-zinc-500">Sort by</span>
        {sortButton("tier", "Tier")}
        {sortButton("confidence", "Confidence")}
        {sortButton("recommended_action", "Action")}
      </div>

      <div className="overflow-x-auto rounded-lg border border-zinc-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-600">
            <tr>
              <th className="px-3 py-3 font-semibold">Account</th>
              <th className="px-3 py-3 font-semibold">Signal</th>
              <th className="px-3 py-3 font-semibold">Confidence</th>
              <th className="px-3 py-3 font-semibold">Persona</th>
              <th className="px-3 py-3 font-semibold">Action</th>
              <th className="px-3 py-3 text-right font-semibold">SLA (h)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {rows.map((a) => {
              const isOpen = open === a.account_name;
              return (
                <Fragment key={a.account_name}>
                  <tr className={isOpen ? "bg-blue-50/50" : "hover:bg-zinc-50"}>
                    <td className="px-3 py-3 align-top">
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : a.account_name)}
                        aria-expanded={isOpen}
                        className="text-left font-semibold text-zinc-900 underline-offset-2 hover:underline"
                      >
                        {a.account_name}
                      </button>
                      <div className="text-xs text-zinc-500">
                        {a.tier} · {a.region}
                      </div>
                    </td>
                    <td className="max-w-md px-3 py-3 align-top text-zinc-700">{a.signal}</td>
                    <td className="px-3 py-3 align-top">
                      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${CONFIDENCE_STYLE[a.confidence]}`}>
                        {a.confidence}
                      </span>
                    </td>
                    <td className="px-3 py-3 align-top text-zinc-700">{a.persona}</td>
                    <td className="px-3 py-3 align-top font-medium">{a.recommended_action}</td>
                    <td className="px-3 py-3 text-right align-top tabular-nums">{a.sla_hours || "—"}</td>
                  </tr>
                  {isOpen && (
                    <tr className="bg-blue-50/50">
                      <td colSpan={6} className="px-3 pb-5 pt-1">
                        <div className="grid gap-4 rounded-lg border border-blue-200 bg-white p-4 sm:grid-cols-2">
                          <Detail label="Play" value={a.play_name} />
                          <Detail label="Why now" value={a.causal_logic} />
                          <Detail label="Signal date" value={a.signal_date} />
                          <div>
                            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Source</div>
                            <a href={a.signal_source} target="_blank" rel="noreferrer" className="break-all text-sm text-blue-800 underline">
                              {a.signal_source}
                            </a>
                          </div>
                          <Detail label="Segment and role" value={`${a.segment} · ${a.stablecoin_role}`} />
                          <Detail label="Next step" value={a.next_step} />
                          {a.email_ref && <Detail label="Email" value={`Email ${a.email_ref} in emails.md`} />}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{label}</div>
      <div className="text-sm text-zinc-800">{value}</div>
    </div>
  );
}
