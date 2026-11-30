"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  Calculator,
  Calendar as CalendarIcon,
  FileText,
  Newspaper,
  Wrench,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";

export default function ToolsPage() {
  const {
    isDark,
    activePortfolio,
    riskDollars,
    dailyCapDollars,
    selectedDateKey,
    setSelectedDateKey,
    dayNotes,
    saveNoteForDate,
    tradesByDate,
  } = useDashboard();

  const safeDateKey = selectedDateKey || "2026-11-30";

  const [tab, setTab] = useState<"calculators" | "converters" | "planner">("calculators");

  const [balance, setBalance] = useState(activePortfolio?.balance ?? 100000);
  const [riskPct, setRiskPct] = useState(activePortfolio?.riskPct ?? 0.75);
  const [stopPips, setStopPips] = useState(20);
  const [pipValuePerStdLot, setPipValuePerStdLot] = useState(10);
  const [targetR, setTargetR] = useState(2.5);

  const [usdAmount, setUsdAmount] = useState(1000);
  const [btcPrice, setBtcPrice] = useState(92000);
  const [eurUsdRate, setEurUsdRate] = useState(1.085);

  const [noteDraft, setNoteDraft] = useState(() => dayNotes?.[safeDateKey] ?? "");

  useEffect(() => {
    setNoteDraft(dayNotes?.[safeDateKey] ?? "");
  }, [dayNotes, safeDateKey]);

  const dollarRisk = Math.round((balance * riskPct) / 100);
  const denom = Math.max(stopPips * pipValuePerStdLot, 0.01);
  const suggestedLots = Number((dollarRisk / denom).toFixed(2));
  const projectedReward = Math.round(dollarRisk * targetR);

  const btcAmount = btcPrice > 0 ? (usdAmount / btcPrice).toFixed(5) : "0";
  const eurAmount = eurUsdRate > 0 ? (usdAmount / eurUsdRate).toFixed(2) : "0";

  const dayTradesCount = (tradesByDate?.[safeDateKey] ?? []).length;

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.07] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-5 sm:p-7 ${cardBg}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00D2B1]/10 px-3 py-1 text-xs font-medium text-[#00D2B1]">
                <Wrench size={13} />
                EarnRave Tools
              </span>
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                Beta · Calculators, Converters & Planner
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Risk calculators, converters, calendar & notes
            </h1>
            <p className={`mt-1.5 max-w-2xl text-sm leading-6 ${mutedText}`}>
              Consolidates calculators, converters, calendar dates, and session notes in one place.
              Live market news feeds are in development—always verify economic calendar events before entry.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "calculators", label: "Position & R Calculator", icon: Calculator },
                { id: "converters", label: "FX & Crypto Converter", icon: ArrowLeftRight },
                { id: "planner", label: "Calendar & Notes", icon: CalendarIcon },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition ${
                    active
                      ? "border-[#00D2B1] bg-[#00D2B1] text-[#04110E]"
                      : `${subCardBg} ${mutedText} hover:border-[#00D2B1]/40`
                  }`}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {tab === "calculators" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <section className={`space-y-4 rounded-3xl border p-6 lg:col-span-7 ${cardBg}`}>
            <h2 className="text-base font-semibold">Position Size & Risk-Reward Calculator</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={`text-xs ${mutedText}`}>Account Balance ($)</label>
                <input
                  type="number"
                  value={balance}
                  onChange={(e) => setBalance(Math.max(0, Number(e.target.value)))}
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
                />
              </div>
              <div>
                <label className={`text-xs ${mutedText}`}>Risk per Trade (%)</label>
                <input
                  type="number"
                  step={0.05}
                  value={riskPct}
                  onChange={(e) => setRiskPct(Math.max(0, Number(e.target.value)))}
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
                />
              </div>
              <div>
                <label className={`text-xs ${mutedText}`}>Stop-Loss Distance (Pips)</label>
                <input
                  type="number"
                  step={1}
                  value={stopPips}
                  onChange={(e) => setStopPips(Math.max(1, Number(e.target.value)))}
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
                />
              </div>
              <div>
                <label className={`text-xs ${mutedText}`}>Pip Value / 1.00 Lot ($)</label>
                <input
                  type="number"
                  step={0.5}
                  value={pipValuePerStdLot}
                  onChange={(e) => setPipValuePerStdLot(Math.max(0.1, Number(e.target.value)))}
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
                />
              </div>
            </div>
            <div>
              <label className={`text-xs ${mutedText}`}>Target Reward Multiple (R)</label>
              <input
                type="number"
                step={0.25}
                value={targetR}
                onChange={(e) => setTargetR(Math.max(0.5, Number(e.target.value)))}
                className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
              />
            </div>
          </section>

          <section className={`flex flex-col justify-between rounded-3xl border p-6 lg:col-span-5 ${cardBg}`}>
            <div className="space-y-3">
              <h2 className="text-base font-semibold">Calculated Sizing</h2>
              <div className={`rounded-2xl border p-4 ${subCardBg}`}>
                <p className={`text-xs ${subtleText}`}>Suggested Lot Size</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-[#00D2B1]">
                  {suggestedLots} lots
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className={`rounded-2xl border p-4 ${subCardBg}`}>
                  <p className={`text-xs ${subtleText}`}>Max Loss (1R)</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-amber-400">
                    -${dollarRisk.toLocaleString()}
                  </p>
                </div>
                <div className={`rounded-2xl border p-4 ${subCardBg}`}>
                  <p className={`text-xs ${subtleText}`}>Target Gain (+{targetR}R)</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-[#00D2B1]">
                    +${projectedReward.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
            <p className={`mt-4 text-[11px] leading-5 ${subtleText}`}>
              Active portfolio baseline: ${riskDollars.toLocaleString()}/trade risk · $
              {dailyCapDollars.toLocaleString()} 2% daily cap.
            </p>
          </section>
        </div>
      )}

      {tab === "converters" && (
        <div className="grid gap-6 md:grid-cols-2">
          <section className={`space-y-4 rounded-3xl border p-6 ${cardBg}`}>
            <h2 className="text-base font-semibold">Quick FX & Crypto Converter</h2>
            <div>
              <label className={`text-xs ${mutedText}`}>Amount (USD)</label>
              <input
                type="number"
                value={usdAmount}
                onChange={(e) => setUsdAmount(Math.max(0, Number(e.target.value)))}
                className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none ${subCardBg}`}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`text-xs ${mutedText}`}>BTC/USD Reference ($)</label>
                <input
                  type="number"
                  value={btcPrice}
                  onChange={(e) => setBtcPrice(Math.max(1, Number(e.target.value)))}
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none ${subCardBg}`}
                />
              </div>
              <div>
                <label className={`text-xs ${mutedText}`}>EUR/USD Reference</label>
                <input
                  type="number"
                  step={0.001}
                  value={eurUsdRate}
                  onChange={(e) => setEurUsdRate(Math.max(0.01, Number(e.target.value)))}
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none ${subCardBg}`}
                />
              </div>
            </div>
          </section>

          <section className={`space-y-3 rounded-3xl border p-6 ${cardBg}`}>
            <h2 className="text-base font-semibold">Converted Estimates</h2>
            <div className={`rounded-2xl border p-4 ${subCardBg}`}>
              <p className={`text-xs ${subtleText}`}>Estimated BTC</p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#00D2B1]">{btcAmount} BTC</p>
            </div>
            <div className={`rounded-2xl border p-4 ${subCardBg}`}>
              <p className={`text-xs ${subtleText}`}>Estimated EUR</p>
              <p className="mt-1 font-mono text-xl font-semibold">€{eurAmount}</p>
            </div>
            <div className={`flex items-center gap-2 rounded-2xl border border-dashed p-3 text-xs ${subCardBg} ${subtleText}`}>
              <Newspaper size={14} className="shrink-0 text-[#00D2B1]" />
              <span>Live news & economic events feed: In Development</span>
            </div>
          </section>
        </div>
      )}

      {tab === "planner" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <section className={`space-y-4 rounded-3xl border p-6 lg:col-span-5 ${cardBg}`}>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <CalendarIcon size={16} className="text-[#00D2B1]" />
              <span>Date & Logged Trades</span>
            </div>
            <div>
              <label className={`text-xs ${mutedText}`}>Select Date</label>
              <input
                type="date"
                value={safeDateKey}
                onChange={(e) => {
                  const nextDate = e.target.value;
                  setSelectedDateKey(nextDate);
                  setNoteDraft(dayNotes?.[nextDate] ?? "");
                }}
                className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-xs outline-none ${subCardBg}`}
              />
            </div>
            <div className={`rounded-2xl border p-4 text-xs ${subCardBg}`}>
              <p className="font-semibold">
                Trades on {safeDateKey}: {dayTradesCount}
              </p>
              <p className={`mt-1 ${mutedText}`}>
                Use your Journal tab to log or review full trade details for this session.
              </p>
            </div>
          </section>

          <section className={`space-y-4 rounded-3xl border p-6 lg:col-span-7 ${cardBg}`}>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <FileText size={16} className="text-[#00D2B1]" />
              <span>Session & Playbook Note ({safeDateKey})</span>
            </div>
            <textarea
              rows={5}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write pre-session bias, key levels, or post-session rule notes..."
              className={`w-full rounded-2xl border p-3.5 text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
            />
            <button
              type="button"
              onClick={() => void saveNoteForDate(safeDateKey, noteDraft)}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#00D2B1] px-5 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
            >
              Save note
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
