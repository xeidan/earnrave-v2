"use client";

import { useMemo } from "react";
import { EmptyPortfolioState, TradeEntry, useDashboard } from "../DashboardContext";

const NEWS_DAYS: Record<string, string> = {
  "2026-11-27": "US Core PCE / Month-end flow",
  "2026-11-25": "FOMC Minutes / High volatility",
};

function formatCompactPnl(val: number) {
  const abs = Math.abs(val);
  const sign = val >= 0 ? "+" : "-";
  if (abs >= 1000) return `${sign}$${(abs / 1000).toFixed(1)}k`;
  return `${sign}$${abs}`;
}

export default function CalendarPage() {
  const { isDark, activePortfolio, trades, selectedDateKey, setSelectedDateKey } = useDashboard();
  if (!activePortfolio) return <EmptyPortfolioState />;

  const tradesByDate = useMemo(() => {
    const map: Record<string, TradeEntry[]> = {};
    for (const t of trades) {
      if (!map[t.dateKey]) map[t.dateKey] = [];
      map[t.dateKey].push(t);
    }
    return map;
  }, [trades]);

  const novemberDays = Array.from({ length: 30 }, (_, idx) => {
    const day = idx + 1;
    const dateKey = `2026-11-${String(day).padStart(2, "0")}`;
    const dayTrades = tradesByDate[dateKey] ?? [];
    const dayPnl = dayTrades.reduce((s, t) => s + t.pnl, 0);
    return { day, dateKey, dayTrades, dayPnl, news: NEWS_DAYS[dateKey] };
  });

  const selectedDayTrades = tradesByDate[selectedDateKey] ?? [];

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.06] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
      <div className={`rounded-2xl border p-4 sm:p-6 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">CALENDAR · NOVEMBER 2026</p>
            <h1 className="mt-1 text-xl font-semibold">Daily P&L & News Days</h1>
          </div>
          <span className={`text-xs ${subtleText}`}>Tap a day to inspect</span>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-[10px] font-medium sm:gap-2 sm:text-[11px]">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className={`py-1 ${subtleText}`}>{d}</div>
          ))}

          {novemberDays.map(({ day, dateKey, dayTrades, dayPnl, news }) => {
            const isSelected = selectedDateKey === dateKey;
            const hasTrades = dayTrades.length > 0;
            return (
              <button
                key={dateKey}
                type="button"
                onClick={() => setSelectedDateKey(dateKey)}
                className={`flex min-h-[56px] flex-col justify-between overflow-hidden rounded-xl border p-1.5 text-left transition sm:min-h-[68px] sm:p-2 ${
                  isSelected
                    ? "border-[#00D2B1] bg-[#00D2B1]/10"
                    : hasTrades
                      ? dayPnl >= 0
                        ? "border-[#00D2B1]/25 bg-[#00D2B1]/[0.05]"
                        : "border-amber-400/30 bg-amber-400/[0.05]"
                      : isDark
                        ? "border-white/[0.06] bg-[#090C0B] hover:border-white/[0.15]"
                        : "border-slate-200/80 bg-slate-50 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] sm:text-xs">{day}</span>
                  {news && <span title={news} className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />}
                </div>

                {hasTrades ? (
                  <>
                    <span className={`truncate font-mono text-[10px] font-semibold sm:hidden ${dayPnl >= 0 ? "text-[#00D2B1]" : "text-amber-400"}`}>
                      {formatCompactPnl(dayPnl)}
                    </span>
                    <span className={`hidden truncate font-mono text-[10px] font-semibold sm:inline ${dayPnl >= 0 ? "text-[#00D2B1]" : "text-amber-400"}`}>
                      {dayPnl >= 0 ? "+" : "-"}${Math.abs(dayPnl).toLocaleString()}
                    </span>
                  </>
                ) : (
                  <span className={`text-[10px] ${subtleText}`}>—</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
        <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">SELECTED DAY · {selectedDateKey}</p>
        {NEWS_DAYS[selectedDateKey] && (
          <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs text-amber-300">
            Economic Event: <strong>{NEWS_DAYS[selectedDateKey]}</strong>
          </div>
        )}
        <div className="mt-4 space-y-3">
          {selectedDayTrades.length === 0 ? (
            <p className={`text-sm ${mutedText}`}>No trades logged on this date.</p>
          ) : (
            selectedDayTrades.map((t) => (
              <div key={t.id} className={`rounded-xl border p-4 text-xs ${subCardBg}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold">{t.pair} ({t.side})</span>
                  <span className={`font-mono font-semibold ${t.pnl >= 0 ? "text-[#00D2B1]" : "text-amber-400"}`}>
                    {t.pnl >= 0 ? "+" : "-"}${Math.abs(t.pnl).toLocaleString()}
                  </span>
                </div>
                <p className={`mt-2 leading-5 ${mutedText}`}>{t.note}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
