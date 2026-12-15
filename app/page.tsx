import { loadAccounts, loadCsv } from "@/lib/accounts";
import AccountsTable from "./AccountsTable";

export default function Page() {
  const accounts = loadAccounts();
  const contacts = loadCsv("contacts.csv");

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-6 flex flex-col gap-2 border-b border-zinc-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-800">Chainalysis outbound play · Phase 1: US</p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Stablecoin compliance, Tier 1</h1>
        <p className="max-w-3xl text-sm leading-6 text-zinc-600">
          {accounts.length} US accounts, each with a dated, sourced signal of a different type. All of them face the
          GENIUS Act&apos;s January 18, 2027 effective date. Ranked by Fit + Timing + Access + Intent. Click a row for
          the seller brief.
        </p>
      </header>
      <AccountsTable accounts={accounts} contacts={contacts} />
      <footer className="mt-8 text-xs text-zinc-500">
        Verified means a regulator or company release. Likely means trade press. Assumption means inferred, and it
        never sends. Check the CRM before any send: customers and open opportunities go to the account owner.
      </footer>
    </main>
  );
}
