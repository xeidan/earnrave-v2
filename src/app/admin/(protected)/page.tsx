
import Link from "next/link";
import { requireAdmin } from "@/lib/supabase/require-admin";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Radio,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";

function formatNumber(value: number, decimals = 2) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function StatCard({
  label,
  value,
  description,
  icon: Icon,
}: {
  label: string;
  value: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0C0F0F] p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium tracking-wide text-neutral-400">
          {label}
        </p>
        <Icon size={18} className="text-[#00D2B1]" />
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-tight text-white">
        {value}
      </p>
      <p className="mt-2 text-xs text-neutral-500">{description}</p>
    </div>
  );
}

export default async function AdminDashboard() {
  const { supabase, user } = await requireAdmin();

  const [
    { count: totalSignals, error: signalsCountError },
    { count: activeSignals, error: activeCountError },
    { data: recentSignals, error: recentError },
    { data: results, error: resultsError },
  ] = await Promise.all([
    supabase
      .from("signals")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("signals")
      .select("*", { count: "exact", head: true })
      .in("status", ["published", "running"]),

    supabase
      .from("signals")
      .select("id, signal_code, pair, market, action, status, created_at")
      .order("created_at", { ascending: false })
      .limit(8),

    supabase
      .from("signal_results")
      .select("id, signal_id, outcome, final_r, closed_at")
      .order("closed_at", { ascending: true }),
  ]);

  const queryError =
    signalsCountError ||
    activeCountError ||
    recentError ||
    resultsError;

  const completedResults = results ?? [];

  const wins = completedResults.filter(
    (result) => result.outcome === "win"
  ).length;

  const losses = completedResults.filter(
    (result) => result.outcome === "loss"
  ).length;

  const breakevens = completedResults.filter(
    (result) => result.outcome === "breakeven"
  ).length;

  const completedCount = completedResults.length;

  const winRate =
    completedCount > 0 ? (wins / completedCount) * 100 : null;

  const netR = completedResults.reduce(
    (total, result) => total + Number(result.final_r),
    0
  );

  const grossProfit = completedResults.reduce(
    (total, result) => {
      const value = Number(result.final_r);
      return value > 0 ? total + value : total;
    },
    0
  );

  const grossLoss = Math.abs(
    completedResults.reduce(
      (total, result) => {
        const value = Number(result.final_r);
        return value < 0 ? total + value : total;
      },
      0
    )
  );

  const profitFactor =
    grossLoss > 0 ? grossProfit / grossLoss : null;

  // Calculate maximum drawdown from the chronological R results.
  let equity = 0;
  let peak = 0;
  let maxDrawdown = 0;

  for (const result of completedResults) {
    equity += Number(result.final_r);
    peak = Math.max(peak, equity);

    const drawdown = peak - equity;
    maxDrawdown = Math.max(maxDrawdown, drawdown);
  }

  const metrics = [
    {
      label: "Total signals",
      value: String(totalSignals ?? 0),
      description: "All signals in the database",
      icon: Radio,
    },
    {
      label: "Active signals",
      value: String(activeSignals ?? 0),
      description: "Published and running",
      icon: Activity,
    },
    {
      label: "Completed signals",
      value: String(completedCount),
      description: "Signals with recorded results",
      icon: Target,
    },
    {
      label: "Win rate",
      value:
        winRate === null ? "—" : `${formatNumber(winRate, 1)}%`,
      description: "Wins divided by all completed results",
      icon: TrendingUp,
    },
    {
      label: "Net performance",
      value: `${netR > 0 ? "+" : ""}${formatNumber(netR)}R`,
      description: "Total realised R-multiples",
      icon: BarChart3,
    },
    {
      label: "Profit factor",
      value:
        profitFactor === null ? "—" : formatNumber(profitFactor),
      description: "Gross profit divided by gross loss",
      icon: ArrowUpRight,
    },
    {
      label: "Maximum drawdown",
      value: `${formatNumber(maxDrawdown)}R`,
      description: "Largest peak-to-trough decline",
      icon: ArrowDownRight,
    },
    {
      label: "Break-even",
      value: String(breakevens),
      description: "Completed signals with zero outcome",
      icon: ShieldCheck,
    },
  ];

  return (
    <main className="min-h-screen bg-[#080A0A] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-[11px] font-medium tracking-[.2em] text-[#00D2B1]">
              EARNRAVE ADMIN
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">
              Overview
            </h1>
            <p className="mt-2 text-sm text-neutral-400">
              Monitor signals and trading performance.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0C0F0F] px-4 py-3">
            <ShieldCheck size={17} className="text-[#00D2B1]" />
            <div>
              <p className="text-xs font-medium text-white">
                Administrator
              </p>
              <p className="text-[11px] text-neutral-500">
                {user.email}
              </p>
            </div>
          </div>
        </header>

        {queryError && (
          <div className="mt-8 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            Unable to load all dashboard data. Check your Supabase
            permissions and database queries, then refresh this page.
          </div>
        )}

        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-medium text-neutral-300">
              Signal overview
            </h2>
            <span className="text-[11px] text-neutral-500">
              All time
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <StatCard key={metric.label} {...metric} />
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0F0F]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-5">
              <div>
                <h2 className="font-medium">Recent signals</h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Latest signals added to the database
                </p>
              </div>
              <Radio size={18} className="text-[#00D2B1]" />
            </div>

            {recentSignals && recentSignals.length > 0 ? (
              <div className="divide-y divide-white/[0.06]">
                {recentSignals.map((signal) => (
                  <div
                    key={signal.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {signal.pair}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        {signal.signal_code || signal.market} ·{" "}
                        {signal.action}
                      </p>
                    </div>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wide text-neutral-300">
                      {signal.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-5 py-12 text-center">
                <Radio
                  size={24}
                  className="mx-auto text-neutral-600"
                />
                <p className="mt-3 text-sm text-neutral-400">
                  No signals created yet.
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0C0F0F] p-5">
            <h2 className="font-medium">Performance summary</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Based on recorded signal results
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-400">Wins</span>
                <span className="text-sm font-medium text-emerald-400">
                  {wins}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-400">Losses</span>
                <span className="text-sm font-medium text-red-400">
                  {losses}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-400">
                  Break-even
                </span>
                <span className="text-sm font-medium text-white">
                  {breakevens}
                </span>
              </div>

              <div className="border-t border-white/[0.06] pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-400">
                    Net R
                  </span>
                  <span
                    className={`text-lg font-semibold ${
                      netR > 0
                        ? "text-emerald-400"
                        : netR < 0
                          ? "text-red-400"
                          : "text-white"
                    }`}
                  >
                    {netR > 0 ? "+" : ""}
                    {formatNumber(netR)}R
                  </span>
                </div>
              </div>
            </div>

            {completedCount === 0 && (
              <p className="mt-6 text-xs text-neutral-500">
                Performance metrics will appear when completed
                signals have recorded results.
              </p>
            )}
          </div>
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5 text-xs text-neutral-600">
          <span>EarnRave administration</span>
          <Link
            href="/"
            className="transition hover:text-neutral-300"
          >
            Return to website
          </Link>
        </footer>
      </div>
    </main>
  );
}
