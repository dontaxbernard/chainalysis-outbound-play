"use client";

import { Fragment, useState } from "react";
import type { Account } from "@/lib/accounts";

const CONFIDENCE_STYLE: Record<string, string> = {
  Verified: "bg-green-100 text-green-900 ring-green-300",
  Likely: "bg-yellow-100 text-yellow-900 ring-yellow-300",
  Assumption: "bg-red-100 text-red-900 ring-red-300",
};

export default function AccountsTable({
  accounts,
  contacts,
}: {
  accounts: Account[];
  contacts: Record<string, string>[];
}) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-600">
          <tr>
            <th className="px-3 py-3 font-semibold">#</th>
            <th className="px-3 py-3 font-semibold">Account</th>
            <th className="px-3 py-3 font-semibold">Signal</th>
            <th className="px-3 py-3 font-semibold">Score</th>
            <th className="px-3 py-3 font-semibold">Confidence</th>
            <th className="px-3 py-3 font-semibold">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {accounts.map((a) => {
            const isOpen = open === a.account_name;
            return (
              <Fragment key={a.account_name}>
                <tr className={isOpen ? "bg-blue-50/50" : "hover:bg-zinc-50"}>
                  <td className="px-3 py-3 align-top tabular-nums text-zinc-500">{a.rank}</td>
                  <td className="px-3 py-3 align-top">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : a.account_name)}
                      aria-expanded={isOpen}
                      className="text-left font-semibold text-zinc-900 underline-offset-2 hover:underline"
                    >
                      {a.account_name}
                    </button>
                    <div className="text-xs text-zinc-500">{a.hq} · Segment {a.segment}</div>
                  </td>
                  <td className="max-w-md px-3 py-3 align-top text-zinc-700">
                    <div className="text-xs font-semibold uppercase tracking-wide text-blue-800">{a.signal_type}</div>
                    {a.signal}
                    <div className="mt-1 text-xs text-zinc-500">
                      {a.signal_date} · {a.signal_age_days} days old
                    </div>
                  </td>
                  <td className="px-3 py-3 align-top tabular-nums">
                    <div className="font-semibold">{a.composite}/20</div>
                    <div className="text-xs text-zinc-500">{a.playbook_tier}</div>
                  </td>
                  <td className="px-3 py-3 align-top">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${CONFIDENCE_STYLE[a.confidence]}`}>
                      {a.confidence}
                    </span>
                  </td>
                  <td className="px-3 py-3 align-top">
                    <div className="font-medium">{a.recommended_action}</div>
                    <div className="text-xs text-zinc-500">within {a.sla_hours}h</div>
                  </td>
                </tr>
                {isOpen && (
                  <tr className="bg-blue-50/50">
                    <td colSpan={6} className="px-3 pb-5 pt-1">
                      <div className="grid gap-4 rounded-lg border border-blue-200 bg-white p-4 sm:grid-cols-2">
                        <Detail label="Why now" value={a.why_now} />
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Who (Clay, confirm role before send)</div>
                          <ul className="text-sm text-zinc-800">
                            {contacts
                              .filter((c) => c.account_name === a.account_name)
                              .map((c) => (
                                <li key={c.linkedin_url}>
                                  <a href={c.linkedin_url} target="_blank" rel="noreferrer" className="text-blue-800 underline">
                                    {c.full_name}
                                  </a>
                                  , {c.title} ({c.sequence_role})
                                </li>
                              ))}
                          </ul>
                        </div>
                        <Detail label="What to lead with" value={a.chainalysis_fit} />
                        <Detail
                          label="Score (Fit + Timing + Access + Intent)"
                          value={`${a.fit} + ${a.timing} + ${a.access} + ${a.intent} = ${a.composite}. Access and Intent are defaults until confirmed.`}
                        />
                        <Detail label="Customer status" value={a.customer_status} />
                        <Detail label="Marketing touches" value={a.marketing_touches || "None yet. Campaign not started"} />
                        <Detail label="Sequence" value={a.sequence} />
                        <Detail label="If no one acts" value={a.if_no_one_acts} />
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Source</div>
                          <a href={a.signal_source} target="_blank" rel="noreferrer" className="break-all text-sm text-blue-800 underline">
                            {a.signal_source}
                          </a>
                        </div>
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
