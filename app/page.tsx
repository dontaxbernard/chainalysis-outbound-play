import { loadAccounts } from "@/lib/accounts";
import AccountsTable from "./AccountsTable";

export default function Page() {
  const accounts = loadAccounts();
  const tier1 = accounts.filter((a) => a.tier === "Tier 1").length;
  const verified = accounts.filter((a) => a.confidence === "Verified").length;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-6 flex flex-col gap-2 border-b border-zinc-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-800">
          Chainalysis outbound play
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Stablecoin compliance, Americas
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-zinc-600">
          {accounts.length} accounts with a sourced signal, a confidence level and the next action for the
          rep. {tier1} are Tier 1 and {verified} signals are verified at the source. Click a row for the
          full brief.
        </p>
      </header>
      <AccountsTable accounts={accounts} />
      <footer className="mt-8 text-xs text-zinc-500">
        Verified: regulator or company release. Likely: reputable trade press. Assumption: inferred, check
        before outreach. Existing customers route to the account owner. Every account needs a CRM check
        before any send.
      </footer>
    </main>
  );
}
