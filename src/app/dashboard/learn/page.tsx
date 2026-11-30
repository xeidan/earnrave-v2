"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  ChevronRight,
  Coins,
  GraduationCap,
  HelpCircle,
  Languages,
  X,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";

export default function LearnHubPage() {
  const { isDark } = useDashboard();
  const [unavailableNotice, setUnavailableNotice] = useState<string | null>(null);

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.07] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";

  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-5 sm:p-7 ${cardBg}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00D2B1]/10 px-3 py-1 text-xs font-medium text-[#00D2B1]">
            <GraduationCap size={13} />
            EarnRave Learn
          </span>
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            Beta · Forex & Crypto Courses Active
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          Learn Forex or Crypto in 4 simple phases
        </h1>
        <p className={`mt-1.5 max-w-2xl text-sm leading-6 ${mutedText}`}>
          Choose a course below to open its 4-phase track. Quizzes and Glossary are not available yet.
        </p>

        {unavailableNotice && (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0 text-amber-300" />
              <span>{unavailableNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setUnavailableNotice(null)}
              aria-label="Dismiss notice"
              className="rounded-lg p-1 text-amber-200/80 hover:bg-amber-400/15"
            >
              <X size={14} />
            </button>
          </div>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className={`flex flex-col justify-between rounded-2xl border p-5 ${subCardBg}`}>
            <div>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D2B1]/15 text-[#00D2B1]">
                <BookOpen size={16} />
              </div>
              <h2 className="mt-3.5 text-base font-semibold">Learn Forex (Phases 1–4)</h2>
              <p className={`mt-1.5 text-xs leading-5 ${mutedText}`}>
                Basics & pairs, sessions/pips/lots/orders, market analysis, and your trading plan.
              </p>
            </div>
            <Link
              href="/dashboard/learn/forex"
              className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
            >
              <span>Start Forex Course</span>
              <ChevronRight size={15} />
            </Link>
          </div>

          <div className={`flex flex-col justify-between rounded-2xl border p-5 ${subCardBg}`}>
            <div>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D2B1]/15 text-[#00D2B1]">
                <Coins size={16} />
              </div>
              <h2 className="mt-3.5 text-base font-semibold">Learn Crypto (Phases 1–4)</h2>
              <p className={`mt-1.5 text-xs leading-5 ${mutedText}`}>
                Crypto basics & wallet safety, leverage & risk, key levels, and scam protection.
              </p>
            </div>
            <Link
              href="/dashboard/learn/crypto"
              className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
            >
              <span>Start Crypto Course</span>
              <ChevronRight size={15} />
            </Link>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className={`flex items-center justify-between gap-4 rounded-2xl border p-4 ${subCardBg}`}>
            <div className="flex items-center gap-3">
              <HelpCircle size={16} className="shrink-0 text-neutral-400" />
              <div>
                <p className="text-xs font-semibold">Trading Quizzes</p>
                <p className={`text-[11px] ${mutedText}`}>Not available yet</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setUnavailableNotice("Trading Quizzes is not available yet.")}
              className="h-9 rounded-xl border border-white/[0.12] px-3 text-xs font-medium text-neutral-300 transition hover:border-amber-400/40 hover:text-amber-200"
            >
              Test Yourself
            </button>
          </div>

          <div className={`flex items-center justify-between gap-4 rounded-2xl border p-4 ${subCardBg}`}>
            <div className="flex items-center gap-3">
              <Languages size={16} className="shrink-0 text-neutral-400" />
              <div>
                <p className="text-xs font-semibold">Forex Glossary</p>
                <p className={`text-[11px] ${mutedText}`}>Not available yet</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setUnavailableNotice("Forex Glossary is not available yet.")}
              className="h-9 rounded-xl border border-white/[0.12] px-3 text-xs font-medium text-neutral-300 transition hover:border-amber-400/40 hover:text-amber-200"
            >
              Learn New Lingo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
