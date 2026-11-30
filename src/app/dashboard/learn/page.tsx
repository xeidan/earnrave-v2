"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Coins,
  GraduationCap,
  ShieldAlert,
  Sparkles,
  Wrench,
} from "lucide-react";
import { EDUCATION_MODULES, useDashboard } from "../DashboardContext";

type LearnTrack = {
  id: string;
  title: string;
  stage: "Beta" | "In Development";
  summary: string;
  lessons: {
    id: string;
    title: string;
    duration: string;
    keyPoint: string;
    body: string;
    visualNote: string;
  }[];
};

const CRYPTO_STARTER_TRACK: LearnTrack = {
  id: "crypto-starter",
  title: "Crypto & Security Starter (Beta)",
  stage: "Beta",
  summary:
    "Foundational crypto concepts alongside core trading lessons—spot vs. perpetuals, leverage traps, wallet safety, and scam awareness.",
  lessons: [
    {
      id: "cr-1",
      title: "Spot vs. Perpetual Futures & Leverage",
      duration: "8 min",
      keyPoint: "High leverage magnifies liquidation risk faster than directional edge.",
      body: "Spot buying means holding the underlying asset directly with no liquidation price. Perpetual futures use leverage and funding rates—oversized leverage is the leading reason traders blow accounts during normal volatility.",
      visualNote: "Visual slot: public/education/crypto-spot-vs-perps.png",
    },
    {
      id: "cr-2",
      title: "Wallets, Keys & Scam Protection",
      duration: "7 min",
      keyPoint: "Never share seed phrases or sign blind wallet approvals.",
      body: "Separate long-term custody from active trading balances. Verify URLs carefully, avoid unsolicited DM signals/airdrops, and keep your seed phrase offline.",
      visualNote: "Visual slot: public/education/crypto-wallet-safety.svg",
    },
    {
      id: "cr-3",
      title: "Applying Fixed Risk to Volatile Pairs",
      duration: "8 min",
      keyPoint: "Size positions by stop distance and dollar risk, not leverage slider numbers.",
      body: "Whether trading EUR/USD, XAU/USD, or BTC/USD, calculate your position size so a full stop-out equals your planned risk percentage rather than an emotional guess.",
      visualNote: "Visual slot: public/education/risk-sizing-flow.svg",
    },
  ],
};

export default function LearnPage() {
  const { isDark, completedLessons, toggleLesson, activePortfolio, riskDollars } = useDashboard();

  const tracks: LearnTrack[] = useMemo(() => {
    const coreTrack: LearnTrack = {
      id: "core-trading",
      title: "Core Trading & Risk Curriculum (Beta)",
      stage: "Beta",
      summary:
        "Your core trading modules in active development—expanding step-by-step with visual diagrams and interactive checks.",
      lessons: EDUCATION_MODULES.flatMap((mod, mIdx) =>
        mod.lessons.map((lessonTitle, lIdx) => ({
          id: `${mod.id}-${lIdx}`,
          title: lessonTitle,
          duration: `${6 + ((mIdx + lIdx) % 4) * 2} min`,
          keyPoint: `Module ${mod.number} (${mod.title}): connect this concept to disciplined execution and risk control.`,
          body: `This lesson belongs to Module ${mod.number}: ${mod.title}. As we build out the full Learn experience, each lesson will pair clear written breakdowns with chart/diagram visuals and a quick check before you apply it in your journal.`,
          visualNote: `Visual slot: public/education/mod-${mod.number}-lesson-${lIdx + 1}.png`,
        }))
      ),
    };
    return [coreTrack, CRYPTO_STARTER_TRACK];
  }, []);

  const [activeTrackId, setActiveTrackId] = useState(tracks[0].id);
  const activeTrack = tracks.find((t) => t.id === activeTrackId) ?? tracks[0];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeLesson = activeTrack.lessons[selectedIdx] ?? activeTrack.lessons[0];

  const allTitles = useMemo(
    () => tracks.flatMap((t) => t.lessons.map((l) => l.title)),
    [tracks]
  );
  const doneCount = allTitles.filter((t) => completedLessons.includes(t)).length;
  const pct = allTitles.length > 0 ? Math.round((doneCount / allTitles.length) * 100) : 0;

  const isDone = completedLessons.includes(activeLesson.title);

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.07] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-5 sm:p-7 ${cardBg}`}>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00D2B1]/10 px-3 py-1 text-xs font-medium text-[#00D2B1]">
                <GraduationCap size={13} />
                EarnRave Learn
              </span>
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                Beta · Building in Phases
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Learn the mechanics, risk rules & crypto basics
            </h1>
            <p className={`mt-1.5 max-w-2xl text-sm leading-6 ${mutedText}`}>
              We are building Learn iteratively—starting with core lessons and a Crypto & Security
              starter track, then adding more chart illustrations, interactive checks, and deeper
              modules. Educational content only, never financial advice.
            </p>
          </div>

          <div className={`w-full rounded-2xl border p-4 lg:w-72 ${subCardBg}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={mutedText}>Progress</span>
              <span className="font-mono font-semibold text-[#00D2B1]">
                {doneCount}/{allTitles.length} ({pct}%)
              </span>
            </div>
            <div className={`mt-2.5 h-2 w-full overflow-hidden rounded-full ${isDark ? "bg-white/[0.08]" : "bg-slate-200"}`}>
              <div className="h-full rounded-full bg-[#00D2B1] transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
            <p className={`mt-2 text-[11px] ${subtleText}`}>
              Active risk target: <strong className="text-[#00D2B1]">${riskDollars.toLocaleString()}</strong>
              {activePortfolio ? ` (${activePortfolio.name})` : ""}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {tracks.map((tr) => {
            const active = tr.id === activeTrack.id;
            return (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  setActiveTrackId(tr.id);
                  setSelectedIdx(0);
                }}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                  active
                    ? "border-[#00D2B1] bg-[#00D2B1]/15 text-[#00D2B1]"
                    : `${subCardBg} ${mutedText} hover:border-[#00D2B1]/35`
                }`}
              >
                {tr.id === "crypto-starter" ? <Coins size={14} /> : <BookOpen size={14} />}
                <span>{tr.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className={`rounded-3xl border p-5 lg:col-span-5 ${cardBg}`}>
          <h2 className="text-base font-semibold">{activeTrack.title}</h2>
          <p className={`mt-1 text-xs leading-5 ${mutedText}`}>{activeTrack.summary}</p>

          <div className="mt-4 space-y-2">
            {activeTrack.lessons.map((lesson, idx) => {
              const done = completedLessons.includes(lesson.title);
              const selected = idx === selectedIdx;
              return (
                <div
                  key={lesson.id}
                  className={`flex items-center justify-between gap-2 rounded-2xl border p-3 transition ${
                    selected
                      ? "border-[#00D2B1]/60 bg-[#00D2B1]/[0.07]"
                      : `${subCardBg} hover:border-[#00D2B1]/30`
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                  >
                    <span className="mt-0.5 font-mono text-xs text-[#00D2B1]">0{idx + 1}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium leading-5 sm:text-sm">{lesson.title}</p>
                      <span className={`inline-flex items-center gap-1 text-[11px] ${subtleText}`}>
                        <Clock size={11} />
                        {lesson.duration}
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleLesson(lesson.title)}
                    aria-label="Toggle lesson completion"
                    className="shrink-0 rounded-lg p-1 text-[#00D2B1] hover:bg-[#00D2B1]/10"
                  >
                    {done ? <CheckCircle2 size={18} /> : <Circle size={18} className={subtleText} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <article className={`flex flex-col justify-between rounded-3xl border p-6 lg:col-span-7 ${cardBg}`}>
          <div>
            <div className="flex items-center justify-between text-xs text-[#00D2B1]">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={14} />
                Lesson {selectedIdx + 1} of {activeTrack.lessons.length}
              </span>
              <span className={subtleText}>{activeLesson.duration}</span>
            </div>

            <h2 className="mt-4 text-xl font-semibold sm:text-2xl">{activeLesson.title}</h2>

            <div className={`mt-5 rounded-2xl border p-4 ${subCardBg}`}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
                Core Concept
              </p>
              <p className={`mt-2 text-sm leading-6 ${mutedText}`}>{activeLesson.body}</p>
            </div>

            <div className="mt-4 rounded-2xl border border-[#00D2B1]/30 bg-[#00D2B1]/[0.06] p-4">
              <p className="text-xs font-semibold text-[#00D2B1]">Key Takeaway</p>
              <p className="mt-1 text-xs leading-5 sm:text-sm">{activeLesson.keyPoint}</p>
            </div>

            <div className={`mt-4 flex items-center justify-between gap-3 rounded-2xl border border-dashed p-3.5 text-xs ${subCardBg}`}>
              <span className={`inline-flex items-center gap-2 ${subtleText}`}>
                <ShieldAlert size={14} className="shrink-0 text-amber-400" />
                <span>{activeLesson.visualNote}</span>
              </span>
              <Link
                href="/dashboard/tools"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-[#00D2B1] hover:underline"
              >
                <Wrench size={13} />
                Open Tools
              </Link>
            </div>
          </div>

          <div className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
            <button
              type="button"
              onClick={() => void toggleLesson(activeLesson.title)}
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-medium transition ${
                isDone
                  ? "border-[#00D2B1]/40 bg-[#00D2B1]/15 text-[#00D2B1]"
                  : `${subCardBg} hover:border-[#00D2B1]/40`
              }`}
            >
              <CheckCircle2 size={15} />
              {isDone ? "Completed" : "Mark complete"}
            </button>

            <button
              type="button"
              onClick={async () => {
                if (!isDone) await toggleLesson(activeLesson.title);
                if (selectedIdx < activeTrack.lessons.length - 1) {
                  setSelectedIdx((i) => i + 1);
                }
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
            >
              <span>{isDone ? "Next lesson" : "Complete & next"}</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
