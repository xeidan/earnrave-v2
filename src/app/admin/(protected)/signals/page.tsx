
import Link from "next/link";
import { requireAdminPermission } from "@/lib/supabase/require-admin";
import CleanupOldSignalsButton from "./cleanup-old-signals-button";

type SignalStatus =
  | "draft"
  | "published"
  | "running"
  | "closed"
  | "cancelled"
  | "invalid";

type Market = "Forex" | "Crypto" | "Gold";

const statuses: SignalStatus[] = [
  "draft",
  "published",
  "running",
  "closed",
  "cancelled",
  "invalid",
];

const markets: Market[] = ["Forex", "Crypto", "Gold"];

const statusStyles: Record<SignalStatus, string> = {
  draft: "bg-neutral-800 text-neutral-300",
  published: "bg-blue-500/10 text-blue-400",
  running: "bg-[#00D2B1]/10 text-[#00D2B1]",
  closed: "bg-purple-500/10 text-purple-400",
  cancelled: "bg-red-500/10 text-red-400",
  invalid: "bg-orange-500/10 text-orange-400",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function SignalsPage({
  searchParams,
}: {
  searchParams: Promise<{
    market?: string;
    status?: string;
  }>;
}) {
  const { supabase } = await requireAdminPermission("signals", "read");

  const { data: canManageSignals } = await supabase.rpc(
    "has_admin_permission",
    { p_product: "signals", p_access_level: "manage" }
  );
  const { data: isSuperAdmin } = await supabase.rpc("is_earnrave_admin");
  const filters = await searchParams;

  const selectedMarket = markets.includes(filters.market as Market)
    ? (filters.market as Market)
    : "";

  const selectedStatus = statuses.includes(
    filters.status as SignalStatus
  )
    ? (filters.status as SignalStatus)
    : "";

  let query = supabase
    .from("signals")
    .select(
      "id, signal_code, pair, market, action, entry_price, status, created_at",
      { count: "exact" }
    )
    .order("created_at", { ascending: false });

  if (selectedMarket) {
    query = query.eq("market", selectedMarket);
  }

  if (selectedStatus) {
    query = query.eq("status", selectedStatus);
  }

  const { data: signals, count, error } = await query;

  return (
    <main className="min-h-screen bg-[#080A0A] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/admin"
              className="mb-3 inline-block text-sm text-neutral-500 hover:text-white"
            >
              ← Admin Dashboard
            </Link>

            <h1 className="text-3xl font-semibold">Signals</h1>

            <p className="mt-2 text-sm text-neutral-400">
              Manage and monitor your trading signals.
            </p>
          </div>

          {canManageSignals === true && (
            <Link
              href="/admin/signals/new"
              className="rounded-lg bg-[#00D2B1] px-5 py-3 text-sm font-semibold text-black hover:bg-[#00bfa2]"
            >
              + Create Signal
            </Link>
          )}
        </div>

        {isSuperAdmin === true && <CleanupOldSignalsButton />}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#101313] p-5">
            <p className="text-sm text-neutral-400">Matching Signals</p>
            <p className="mt-2 text-2xl font-semibold">
              {count ?? 0}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101313] p-5">
            <p className="text-sm text-neutral-400">Market Filter</p>
            <p className="mt-2 text-lg font-medium">
              {selectedMarket || "All markets"}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101313] p-5">
            <p className="text-sm text-neutral-400">Status Filter</p>
            <p className="mt-2 text-lg font-medium capitalize">
              {selectedStatus || "All statuses"}
            </p>
          </div>
        </div>

        <form
          method="GET"
          className="mb-6 flex flex-wrap items-end gap-3 rounded-xl border border-white/10 bg-[#101313] p-4"
        >
          <div>
            <label
              htmlFor="market"
              className="mb-2 block text-xs text-neutral-400"
            >
              Market
            </label>

            <select
              id="market"
              name="market"
              defaultValue={selectedMarket}
              className="rounded-lg border border-white/10 bg-[#080A0A] px-4 py-3 text-sm text-white"
            >
              <option value="">All markets</option>

              {markets.map((market) => (
                <option key={market} value={market}>
                  {market}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="status"
              className="mb-2 block text-xs text-neutral-400"
            >
              Status
            </label>

            <select
              id="status"
              name="status"
              defaultValue={selectedStatus}
              className="rounded-lg border border-white/10 bg-[#080A0A] px-4 py-3 text-sm text-white"
            >
              <option value="">All statuses</option>

              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-white/10 px-5 py-3 text-sm hover:bg-white/15"
          >
            Apply filters
          </button>

          <Link
            href="/admin/signals"
            className="px-3 py-3 text-sm text-neutral-400 hover:text-white"
          >
            Clear filters
          </Link>
        </form>

        {error ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-400">
            Could not load signals: {error.message}
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#101313]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left text-sm">
                <thead className="border-b border-white/10 bg-white/[0.03] text-xs text-neutral-400">
                  <tr>
                    <th className="px-5 py-4 font-medium">Signal</th>
                    <th className="px-5 py-4 font-medium">Market</th>
                    <th className="px-5 py-4 font-medium">Pair</th>
                    <th className="px-5 py-4 font-medium">Direction</th>
                    <th className="px-5 py-4 font-medium">Entry</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 font-medium">Created</th>
                    <th className="px-5 py-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {signals?.map((signal) => {
                    const status = signal.status as SignalStatus;

                    return (
                      <tr
                        key={signal.id}
                        className="transition hover:bg-white/[0.03]"
                      >
                        <td className="px-5 py-4">
                          <span className="font-medium text-white">
                            {signal.signal_code}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-neutral-300">
                          {signal.market}
                        </td>

                        <td className="px-5 py-4 font-medium">
                          {signal.pair}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={
                              signal.action === "BUY"
                                ? "text-[#00D2B1]"
                                : "text-red-400"
                            }
                          >
                            {signal.action}
                          </span>
                        </td>

                        <td className="px-5 py-4 tabular-nums text-neutral-300">
                          {signal.entry_price}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs capitalize ${
                              statusStyles[status] ??
                              "bg-neutral-800 text-neutral-300"
                            }`}
                          >
                            {signal.status}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-neutral-400">
                          {formatDate(signal.created_at)}
                        </td>

                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/admin/signals/${signal.id}`}
                            className="inline-flex items-center rounded-lg border border-[#00D2B1]/30 px-3 py-2 text-xs font-medium text-[#00D2B1] transition hover:bg-[#00D2B1]/10"
                          >
                            View Details →
                          </Link>
                        </td>
                      </tr>
                    );
                  })}

                  {(!signals || signals.length === 0) && (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-5 py-16 text-center text-neutral-500"
                      >
                        No signals found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

