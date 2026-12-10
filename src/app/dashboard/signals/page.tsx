"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useDashboard } from "../DashboardContext";

type Signal = {
  id: string;
  signal_code: string | null;
  pair: string;
  market: string;
  action: "BUY" | "SELL";
  entry_price: number;
  stop_loss: number;
  status: "published" | "running" | "closed";
  analysis: string | null;
  entry_note: string | null;
  published_at: string | null;
  closed_at: string | null;
  created_at: string;
  updated_at: string;
};

type SignalTarget = {
  signal_id: string;
  target_number: number;
  target_price: number;
};

type SignalResult = {
  signal_id: string;
  outcome: string;
  final_r: number;
  realised_pnl: number | null;
  closed_at: string;
  notes: string | null;
};

type SignalWithDetails = Signal & {
  targets: SignalTarget[];
  result: SignalResult | null;
};

function formatPrice(value: number | string) {
  return Number(value).toLocaleString("en-US", {
    maximumFractionDigits: 8,
  });
}

function formatDate(value: string | null) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getRiskReward(signal: Signal, targets: SignalTarget[]) {
  if (!targets.length) return null;

  const risk = Math.abs(
    Number(signal.entry_price) - Number(signal.stop_loss)
  );

  const reward = Math.abs(
    Number(targets[0].target_price) - Number(signal.entry_price)
  );

  if (!risk || !Number.isFinite(reward / risk)) return null;

  return `1:${(reward / risk).toFixed(2)}`;
}

function statusStyle(status: Signal["status"]) {
  switch (status) {
    case "published":
      return "border-blue-500/20 bg-blue-500/10 text-blue-400";
    case "running":
      return "border-[#00D2B1]/20 bg-[#00D2B1]/10 text-[#00D2B1]";
    case "closed":
      return "border-purple-500/20 bg-purple-500/10 text-purple-400";
  }
}

export default function SignalsPage() {
  const { isDark } = useDashboard();

  const supabase = useMemo(() => createClient(), []);

  const [signals, setSignals] = useState<SignalWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSignals() {
      setLoading(true);
      setError(null);

      const { data: signalData, error: signalError } = await supabase
        .from("signals")
        .select(
          "id, signal_code, pair, market, action, entry_price, stop_loss, status, analysis, entry_note, published_at, closed_at, created_at, updated_at"
        )
        .in("status", ["published", "running", "closed"])
        .order("created_at", { ascending: false });

      if (signalError) {
        if (!cancelled) {
          setError(signalError.message);
          setLoading(false);
        }
        return;
      }

      const rows = (signalData ?? []) as Signal[];

      if (rows.length === 0) {
        if (!cancelled) {
          setSignals([]);
          setLoading(false);
        }
        return;
      }

      const signalIds = rows.map((signal) => signal.id);

      const [
        { data: targetData, error: targetError },
        { data: resultData, error: resultError },
      ] = await Promise.all([
        supabase
          .from("signal_targets")
          .select("signal_id, target_number, target_price")
          .in("signal_id", signalIds)
          .order("target_number", { ascending: true }),

        supabase
          .from("signal_results")
          .select(
            "signal_id, outcome, final_r, realised_pnl, closed_at, notes"
          )
          .in("signal_id", signalIds),
      ]);

      if (cancelled) return;

      if (targetError || resultError) {
        setError(
          targetError?.message ??
            resultError?.message ??
            "Could not load signal details."
        );
        setLoading(false);
        return;
      }

      const targets = (targetData ?? []) as SignalTarget[];
      const results = (resultData ?? []) as SignalResult[];

      const completeSignals = rows.map((signal) => ({
        ...signal,
        targets: targets.filter(
          (target) => target.signal_id === signal.id
        ),
        result:
          results.find((result) => result.signal_id === signal.id) ?? null,
      }));

      setSignals(completeSignals);
      setLoading(false);
    }

    loadSignals();

    return () => {
      cancelled = true;
    };
  }, [supabase]);

  const cardBg = isDark
    ? "border-white/[0.08] bg-[#0C0F0F]"
    : "border-slate-200 bg-white shadow-xs";

  const subCardBg = isDark
    ? "border-white/[0.06] bg-[#090C0B]"
    : "border-slate-200/80 bg-slate-50";

  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">
          EARNRAVE · MARKET SIGNALS
        </p>

        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Trading Signals
        </h1>

        <p className={`mt-2 text-sm ${mutedText}`}>
          Market setups published by the EarnRave team.
        </p>
      </div>

      {loading && (
        <div className={`rounded-2xl border p-8 text-center ${cardBg}`}>
          <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#00D2B1]/20 border-t-[#00D2B1]" />
          <p className={`mt-3 text-sm ${mutedText}`}>
            Loading market signals...
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
          <p className="font-medium text-red-400">
            Could not load signals
          </p>
          <p className="mt-2 text-sm text-red-400/80">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-white/10 px-4 py-2 text-xs font-medium transition hover:bg-white/15"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && signals.length === 0 && (
        <div className={`rounded-2xl border p-8 text-center ${cardBg}`}>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00D2B1]/10 text-[#00D2B1]">
            <span className="text-xl">↗</span>
          </div>
          <h2 className="mt-4 text-base font-semibold">
            No signals available
          </h2>
          <p className={`mx-auto mt-2 max-w-sm text-sm leading-6 ${mutedText}`}>
            Published trading signals will appear here when they become
            available.
          </p>
        </div>
      )}

      {!loading && !error && signals.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <p className={`text-xs ${mutedText}`}>
              {signals.length} {signals.length === 1 ? "signal" : "signals"}
            </p>
            <p className={`text-[11px] ${subtleText}`}>
              Latest signals first
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {signals.map((signal) => {
              const isBuy = signal.action === "BUY";
              const rr = getRiskReward(signal, signal.targets);

              return (
                <article
                  key={signal.id}
                  className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${cardBg}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`text-[10px] font-medium tracking-wider ${subtleText}`}>
                        {signal.market.toUpperCase()}
                      </p>
                      <h2 className="mt-1 font-mono text-xl font-semibold">
                        {signal.pair}
                      </h2>
                    </div>

                    <span
                      className={`rounded-md px-2.5 py-1 text-[10px] font-semibold ${
                        isBuy
                          ? "bg-[#00D2B1]/15 text-[#00D2B1]"
                          : "bg-amber-400/15 text-amber-400"
                      }`}
                    >
                      {signal.action}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] font-medium capitalize ${statusStyle(
                        signal.status
                      )}`}
                    >
                      {signal.status}
                    </span>

                    {signal.signal_code && (
                      <span className={`font-mono text-[10px] ${subtleText}`}>
                        {signal.signal_code}
                      </span>
                    )}
                  </div>

                  <div className={`mt-4 grid grid-cols-2 gap-3 rounded-xl border p-3 ${subCardBg}`}>
                    <div>
                      <p className={`text-[10px] ${subtleText}`}>ENTRY PRICE</p>
                      <p className="mt-1 font-mono text-sm font-medium">
                        {formatPrice(signal.entry_price)}
                      </p>
                    </div>

                    <div>
                      <p className={`text-[10px] ${subtleText}`}>STOP LOSS</p>
                      <p className="mt-1 font-mono text-sm font-medium text-red-400">
                        {formatPrice(signal.stop_loss)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className={`text-[10px] font-medium tracking-wider ${subtleText}`}>
                      TAKE-PROFIT TARGETS
                    </p>

                    {signal.targets.length > 0 ? (
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {signal.targets.map((target) => (
                          <div
                            key={`${signal.id}-${target.target_number}`}
                            className={`rounded-lg border p-2.5 ${subCardBg}`}
                          >
                            <p className={`text-[10px] ${subtleText}`}>
                              TARGET {target.target_number}
                            </p>
                            <p className="mt-1 font-mono text-sm font-medium text-[#00D2B1]">
                              {formatPrice(target.target_price)}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className={`mt-2 text-xs ${mutedText}`}>
                        No targets recorded.
                      </p>
                    )}
                  </div>

                  {(signal.analysis || signal.entry_note) && (
                    <div className="mt-4 space-y-3">
                      {signal.analysis && (
                        <div>
                          <p className={`text-[10px] font-medium tracking-wider ${subtleText}`}>
                            MARKET ANALYSIS
                          </p>
                          <p className={`mt-1.5 whitespace-pre-wrap text-xs leading-6 ${mutedText}`}>
                            {signal.analysis}
                          </p>
                        </div>
                      )}

                      {signal.entry_note && (
                        <div>
                          <p className={`text-[10px] font-medium tracking-wider ${subtleText}`}>
                            ENTRY NOTE
                          </p>
                          <p className={`mt-1.5 whitespace-pre-wrap text-xs leading-6 ${mutedText}`}>
                            {signal.entry_note}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {signal.result && (
                    <div className="mt-4 rounded-xl border border-purple-500/20 bg-purple-500/5 p-3">
                      <p className="text-[10px] font-medium tracking-wider text-purple-400">
                        FINAL RESULT
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold capitalize">
                          {signal.result.outcome}
                        </span>
                        <span className="font-mono text-sm font-semibold text-purple-400">
                          {Number(signal.result.final_r).toFixed(2)}R
                        </span>
                      </div>
                      {signal.result.notes && (
                        <p className={`mt-2 text-xs leading-5 ${mutedText}`}>
                          {signal.result.notes}
                        </p>
                      )}
                    </div>
                  )}

                  <div
                    className={`mt-5 flex items-center justify-between gap-3 border-t pt-3.5 text-xs ${
                      isDark ? "border-white/[0.06]" : "border-slate-100"
                    }`}
                  >
                    <span className={subtleText}>
                      {signal.status === "closed"
                        ? `Closed ${formatDate(signal.closed_at)}`
                        : `Published ${formatDate(signal.published_at)}`}
                    </span>

                    {rr && (
                      <span className="shrink-0 font-mono font-medium text-[#00D2B1]">
                        RR {rr}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
