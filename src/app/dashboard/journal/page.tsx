"use client";

import { Check } from "lucide-react";
import { EmptyPortfolioState, useDashboard } from "../DashboardContext";

export default function JournalPage() {
  const { isDark, activePortfolio, trades, riskDollars, dailyCapDollars } = useDashboard();
  if (!activePortfolio) return <EmptyPortfolioState />;

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.06] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">
            JOURNAL · {activePortfolio.name.toUpperCase()}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Trade Log & Rule Habits
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded-xl border px-3 py-1.5 ${subCardBg}`}>
            1R Risk: <strong className="font-mono">${riskDollars.toLocaleString()}</strong>
          </span>
          <span className={`rounded-xl border px-3 py-1.5 ${subCardBg}`}>
            Daily Stop: <strong className="font-mono text-[#00D2B1]">${dailyCapDollars.toLocaleString()} (2%)</strong>
          </span>
        </div>
      </div>

      {/* MOBILE CARD LIST */}
      <div className="space-y-3 md:hidden">
        {trades.map((t) => (
          <div key={t.id} className={`rounded-2xl border p-4 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold">{t.pair}</span>
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                    t.side === "BUY" ? "bg-[#00D2B1]/15 text-[#00D2B1]" : "bg-amber-400/15 text-amber-400"
                  }`}
                >
                  {t.side}
                </span>
              </div>
              <span className={`font-mono text-sm font-semibold ${t.pnl >= 0 ? "text-[#00D2B1]" : "text-amber-400"}`}>
                {t.pnl >= 0 ? "+" : "-"}${Math.abs(t.pnl).toLocaleString()}
              </span>
            </div>
            <p className={`mt-2 text-xs leading-5 ${mutedText}`}>{t.note}</p>
            <div className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] ${isDark ? "border-white/[0.06]" : "border-slate-100"}`}>
              <span className={subtleText}>{t.dateKey} · {t.session}</span>
              <span className={t.followedRules ? "text-[#00D2B1]" : "text-amber-400"}>
                {t.followedRules ? "Rules followed" : "Rule slip"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP TABLE */}
      <div className={`hidden overflow-hidden rounded-2xl border md:block ${cardBg}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className={`border-b text-[11px] uppercase tracking-wider ${isDark ? "border-white/[0.07] bg-[#090C0B] text-neutral-500" : "border-slate-200 bg-slate-50 text-slate-500"}`}>
              <tr>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Pair</th>
                <th className="px-5 py-3.5">Side</th>
                <th className="px-5 py-3.5">Session</th>
                <th className="px-5 py-3.5">R</th>
                <th className="px-5 py-3.5">P&L</th>
                <th className="px-5 py-3.5">Rules</th>
                <th className="px-5 py-3.5">Notes</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? "divide-white/[0.05]" : "divide-slate-100"}`}>
              {trades.map((t) => (
                <tr key={t.id}>
                  <td className={`px-5 py-3.5 font-mono text-xs ${subtleText}`}>{t.dateKey}</td>
                  <td className="px-5 py-3.5 font-mono font-medium">{t.pair}</td>
                  <td className="px-5 py-3.5">
                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${t.side === "BUY" ? "bg-[#00D2B1]/15 text-[#00D2B1]" : "bg-amber-400/15 text-amber-400"}`}>
                      {t.side}
                    </span>
                  </td>
                  <td className={`px-5 py-3.5 text-xs ${mutedText}`}>{t.session}</td>
                  <td className="px-5 py-3.5 font-mono text-xs">{t.rMultiple > 0 ? `+${t.rMultiple}R` : `${t.rMultiple}R`}</td>
                  <td className={`px-5 py-3.5 font-mono font-semibold ${t.pnl >= 0 ? "text-[#00D2B1]" : "text-amber-400"}`}>
                    {t.pnl >= 0 ? "+" : "-"}${Math.abs(t.pnl).toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    {t.followedRules ? (
                      <span className="inline-flex items-center gap-1 text-[#00D2B1]"><Check size={13} /> Followed</span>
                    ) : (
                      <span className="text-amber-400">Slip</span>
                    )}
                  </td>
                  <td className={`max-w-xs truncate px-5 py-3.5 text-xs ${mutedText}`}>{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
