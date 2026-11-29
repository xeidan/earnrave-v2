"use client";

import { TrendingDown, TrendingUp } from "lucide-react";
import { EmptyPortfolioState, useDashboard } from "../DashboardContext";

export default function StatsPage() {
  const { isDark, activePortfolio, trades, stats, dailyCapDollars } = useDashboard();
  if (!activePortfolio) return <EmptyPortfolioState />;

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.06] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">STATS · PERFORMANCE</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Account & Risk Analytics</h1>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className={`rounded-2xl border p-4 sm:p-5 ${cardBg}`}>
          <p className={`text-xs ${subtleText}`}>Net P&L</p>
          <p className={`mt-1.5 font-mono text-xl font-semibold sm:text-2xl ${stats.netPnl >= 0 ? "text-[#00D2B1]" : "text-amber-400"}`}>
            {stats.netPnl >= 0 ? "+" : "-"}${Math.abs(stats.netPnl).toLocaleString()}
          </p>
        </div>
        <div className={`rounded-2xl border p-4 sm:p-5 ${cardBg}`}>
          <p className={`text-xs ${subtleText}`}>Win Rate</p>
          <p className="mt-1.5 font-mono text-xl font-semibold sm:text-2xl">{stats.winRate}%</p>
          <p className={`mt-1 text-[11px] ${subtleText}`}>{stats.wins}/{trades.length} wins</p>
        </div>
        <div className={`rounded-2xl border p-4 sm:p-5 ${cardBg}`}>
          <p className={`text-xs ${subtleText}`}>Average R</p>
          <p className="mt-1.5 font-mono text-xl font-semibold text-[#00D2B1] sm:text-2xl">{stats.avgR}R</p>
        </div>
        <div className={`rounded-2xl border p-4 sm:p-5 ${cardBg}`}>
          <p className={`text-xs ${subtleText}`}>Rule Compliance</p>
          <p className="mt-1.5 font-mono text-xl font-semibold sm:text-2xl">{stats.ruleAdherence}%</p>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-medium">Trade-by-Trade P&L</h2>
          <span className={`text-xs ${subtleText}`}>2% Daily Cap: ${dailyCapDollars.toLocaleString()}</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {trades.map((t) => {
            const positive = t.pnl >= 0;
            return (
              <div key={t.id} className={`rounded-xl border p-3.5 ${subCardBg}`}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-medium">{t.pair}</span>
                  {positive ? <TrendingUp size={14} className="text-[#00D2B1]" /> : <TrendingDown size={14} className="text-amber-400" />}
                </div>
                <div className="my-3 h-2 overflow-hidden rounded-full bg-slate-500/15">
                  <div className={`h-full rounded-full ${positive ? "w-4/5 bg-[#00D2B1]" : "w-2/5 bg-amber-400"}`} />
                </div>
                <p className={`font-mono text-xs font-semibold ${positive ? "text-[#00D2B1]" : "text-amber-400"}`}>
                  {positive ? "+" : "-"}${Math.abs(t.pnl).toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
