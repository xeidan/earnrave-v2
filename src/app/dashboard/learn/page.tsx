"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  LockKeyhole,
  Target,
  Trophy,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";
import { FOREX_PHASES } from "./forex-curriculum";

export default function LearnHubPage() {
  const { isDark, completedLessons } = useDashboard();

  const allLessons = FOREX_PHASES.flatMap((phase) => phase.lessons);
  const isComplete = (lesson: (typeof allLessons)[number]) =>
    completedLessons.includes(lesson.id) ||
    completedLessons.includes(lesson.title);

  const completedCount = allLessons.filter(isComplete).length;
  const progress = allLessons.length
    ? Math.round((completedCount / allLessons.length) * 100)
    : 0;

  const card = isDark
    ? "border-white/[0.08] bg-[#0C0F0F]"
    : "border-slate-200 bg-white shadow-sm";

  const inner = isDark
    ? "border-white/[0.07] bg-[#090C0B]"
    : "border-slate-200 bg-slate-50";

  const muted = isDark ? "text-neutral-400" : "text-slate-600";

  return (
    <main className="space-y-6">
      <section className={`overflow-hidden rounded-3xl border ${card}`}>
        <div className="relative p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#00D2B1]/[0.08] blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00D2B1]/20 bg-[#00D2B1]/10 px-3 py-1.5 text-xs font-medium text-[#00D2B1]">
              <GraduationCap size={14} />
              EARNRAVE ACADEMY
            </div>

            <h1 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Learn Forex from the ground up.
            </h1>

            <p className={`mt-3 max-w-2xl text-sm leading-7 ${muted}`}>
              A structured beginner course that takes you from understanding
              currencies to reading the market, managing risk and building a
              responsible trading process.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/dashboard/learn/forex"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#00D2B1] px-5 text-sm font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
              >
                {completedCount > 0 ? "Continue learning" : "Start learning"}
                <ArrowRight size={16} />
              </Link>

              <div className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-xs ${inner}`}>
                <Clock3 size={14} className="text-[#00D2B1]" />
                Beginner course · 4 phases
              </div>
            </div>
          </div>
        </div>

        <div className={`grid grid-cols-3 border-t ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
          <div className="p-4 sm:p-5">
            <p className={`text-[11px] ${muted}`}>Lessons completed</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">
              {completedCount}
              <span className={`ml-1 text-sm font-normal ${muted}`}>/ {allLessons.length}</span>
            </p>
          </div>
          <div className={`border-x p-4 sm:p-5 ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
            <p className={`text-[11px] ${muted}`}>Course progress</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-[#00D2B1]">
              {progress}%
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className={`text-[11px] ${muted}`}>Learning phases</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">04</p>
          </div>
        </div>
      </section>

      <section className={`rounded-3xl border p-5 sm:p-6 ${card}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
              Your learning path
            </p>
            <h2 className="mt-1 text-xl font-semibold">Forex Beginner Class</h2>
            <p className={`mt-1 text-sm ${muted}`}>
              Complete the phases in order. Build your knowledge one step at a time.
            </p>
          </div>
          <span className="rounded-full border border-[#00D2B1]/20 bg-[#00D2B1]/10 px-3 py-1.5 text-xs font-medium text-[#00D2B1]">
            Beginner level
          </span>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-neutral-700/20">
          <div
            className="h-full rounded-full bg-[#00D2B1] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-2 flex justify-between text-xs">
          <span className={muted}>Overall progress</span>
          <span className="font-medium text-[#00D2B1]">{progress}%</span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {FOREX_PHASES.map((phase) => {
            const done = phase.lessons.filter(isComplete).length;
            const total = phase.lessons.length;
            const percent = total ? Math.round((done / total) * 100) : 0;
            const finished = percent === 100;

            return (
              <Link
                key={phase.id}
                href={`/dashboard/learn/forex/phase-${phase.phaseNumber}`}
                className={`group rounded-2xl border p-4 transition hover:border-[#00D2B1]/50 ${inner}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold tracking-wider text-[#00D2B1]">
                    PHASE 0{phase.phaseNumber}
                  </span>
                  {finished ? (
                    <CheckCircle2 size={18} className="text-[#00D2B1]" />
                  ) : (
                    <ArrowRight size={17} className={`${muted} transition group-hover:translate-x-1 group-hover:text-[#00D2B1]`} />
                  )}
                </div>

                <h3 className="mt-3 font-semibold">
                  {phase.title.replace(/^Phase \d+:\s*/, "")}
                </h3>

                <p className={`mt-2 min-h-12 text-xs leading-5 ${muted}`}>
                  {phase.description}
                </p>

                <div className="mt-4 flex items-center justify-between text-[11px]">
                  <span className={`flex items-center gap-1.5 ${muted}`}>
                    <BookOpen size={12} />
                    {total} lessons
                  </span>
                  <span className="font-medium text-[#00D2B1]">
                    {done}/{total} completed
                  </span>
                </div>

                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-700/20">
                  <div
                    className="h-full rounded-full bg-[#00D2B1] transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={`rounded-3xl border p-5 sm:p-6 ${card}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
              Explore another course
            </p>
            <h2 className="mt-1 text-xl font-semibold">Crypto Beginner Class</h2>
            <p className={`mt-1 text-sm ${muted}`}>
              Learn the foundations of cryptocurrency, blockchain and crypto markets.
            </p>
          </div>
          <Link
            href="/dashboard/learn/crypto"
            className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition hover:border-[#00D2B1] ${inner}`}
          >
            Explore Crypto
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className={`rounded-2xl border p-4 ${card}`}>
          <BookOpen size={18} className="text-[#00D2B1]" />
          <h3 className="mt-3 text-sm font-semibold">Learn the basics</h3>
          <p className={`mt-1 text-xs leading-5 ${muted}`}>
            Understand the language and structure of the Forex market.
          </p>
        </div>

        <div className={`rounded-2xl border p-4 ${card}`}>
          <Target size={18} className="text-[#00D2B1]" />
          <h3 className="mt-3 text-sm font-semibold">Practise what you learn</h3>
          <p className={`mt-1 text-xs leading-5 ${muted}`}>
            Work through examples and apply each new concept.
          </p>
        </div>

        <div className={`rounded-2xl border p-4 ${card}`}>
          <Trophy size={18} className="text-[#00D2B1]" />
          <h3 className="mt-3 text-sm font-semibold">Build real understanding</h3>
          <p className={`mt-1 text-xs leading-5 ${muted}`}>
            Focus on knowledge, risk awareness and good trading habits.
          </p>
        </div>
      </section>

      <p className={`flex items-start gap-2 px-1 text-xs leading-5 ${muted}`}>
        <LockKeyhole size={14} className="mt-0.5 shrink-0" />
        This course is educational. Forex trading involves risk. Completing
        lessons does not guarantee trading success.
      </p>
    </main>
  );
}
