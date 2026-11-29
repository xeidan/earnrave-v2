"use client";

import { EmptyPortfolioState, useDashboard } from "../DashboardContext";

const SIGNALS_LIST = [
  { id: "s1", pair: "EUR/USD", side: "BUY" as const, status: "ACTIVE", entry: "1.0845", sl: "1.0815", tp: "1.0935", rr: "1:3.0", note: "Wait for London pullback and keep risk inside your daily 2% cap." },
  { id: "s2", pair: "XAU/USD", side: "SELL" as const, status: "READY", entry: "2,658.00", sl: "2,670.00", tp: "2,622.00", rr: "1:3.0", note: "Watch NY session rejection; avoid entering right before news releases." },
  { id: "s3", pair: "BTC/USD", side: "BUY" as const, status: "WATCH", entry: "94,800", sl: "93,300", tp: "99,300", rr: "1:3.0", note: "Higher-timeframe support retest. Reduce trade size ahead of weekend." },
];

export default function SignalsPage() {
  const { isDark, activePortfolio, riskDollars } = useDashboard();
  if (!activePortfolio) return <EmptyPortfolioState />;

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.06] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">SIGNALS · RISK-SIZED SETUPS</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Active Market Setups</h1>
        </div>
        <p className={`text-xs ${mutedText}`}>
          Suggested risk: <strong className="font-mono text-[#00D2B1]">${riskDollars.toLocaleString()} ({activePortfolio.riskPct}%)</strong>
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SIGNALS_LIST.map((s) => (
          <div key={s.id} className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg font-semibold">{s.pair}</span>
                  <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${s.side === "BUY" ? "bg-[#00D2B1]/15 text-[#00D2B1]" : "bg-amber-400/15 text-amber-400"}`}>
                    {s.side}
                  </span>
                </div>
                <span className={`font-mono text-[11px] ${subtleText}`}>{s.status}</span>
              </div>
              <div className={`mt-4 grid grid-cols-3 gap-2 rounded-xl border p-3 text-xs ${subCardBg}`}>
                <div>
                  <p className={`text-[10px] ${subtleText}`}>ENTRY</p>
                  <p className="mt-0.5 font-mono font-medium">{s.entry}</p>
                </div>
                <div>
                  <p className={`text-[10px] ${subtleText}`}>STOP</p>
                  <p className="mt-0.5 font-mono font-medium text-amber-400">{s.sl}</p>
                </div>
                <div>
                  <p className={`text-[10px] ${subtleText}`}>TARGET</p>
                  <p className="mt-0.5 font-mono font-medium text-[#00D2B1]">{s.tp}</p>
                </div>
              </div>
              <p className={`mt-4 text-xs leading-6 ${mutedText}`}>{s.note}</p>
            </div>
            <div className={`mt-5 flex items-center justify-between border-t pt-3.5 text-xs ${isDark ? "border-white/[0.06]" : "border-slate-100"}`}>
              <span className={subtleText}>Risk: ${riskDollars.toLocaleString()}</span>
              <span className="font-mono font-medium text-[#00D2B1]">{s.rr}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
