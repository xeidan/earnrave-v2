"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Layers,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";
import type { SimplePhase } from "./tracksData";

export function PhaseTrackView({
  title,
  subtitle,
  badgeText,
  phases,
}: {
  title: string;
  subtitle: string;
  badgeText: string;
  phases: SimplePhase[];
}) {
  const { isDark, completedLessons, toggleLesson } = useDashboard();

  const allLessons = useMemo(
    () => phases.flatMap((p) => p.lessons.map((l) => ({ phase: p, lesson: l }))),
    [phases]
  );

  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState(0);
  const [selectedLessonId, setSelectedLessonId] = useState(
    () => phases[0]?.lessons[0]?.id ?? ""
  );

  const activePhase = phases[selectedPhaseIdx] ?? phases[0];
  const activeEntry =
    allLessons.find((item) => item.lesson.id === selectedLessonId) ?? allLessons[0] ?? null;

  const completedCount = allLessons.filter((item) =>
    completedLessons.includes(item.lesson.title)
  ).length;
  const pct =
    allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;

  const isDone = activeEntry ? completedLessons.includes(activeEntry.lesson.title) : false;

  const nextLesson = useMemo(() => {
    if (!activeEntry) return null;
    const idx = allLessons.findIndex((x) => x.lesson.id === activeEntry.lesson.id);
    return idx >= 0 && idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
  }, [allLessons, activeEntry]);

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.07] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  const selectPhase = (idx: number) => {
    setSelectedPhaseIdx(idx);
    const firstLesson = phases[idx]?.lessons[0];
    if (firstLesson) setSelectedLessonId(firstLesson.id);
  };

  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-5 sm:p-7 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dashboard/learn"
            className={`inline-flex items-center gap-1.5 text-xs font-medium transition hover:text-[#00D2B1] ${mutedText}`}
          >
            <ArrowLeft size={14} />
            <span>Back to Learn</span>
          </Link>
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            {badgeText}
          </span>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
            <p className={`mt-1.5 max-w-2xl text-sm leading-6 ${mutedText}`}>{subtitle}</p>
          </div>

          {/* Simple Gauge + Personal Progress */}
          <div className={`w-full rounded-2xl border p-4 lg:w-80 ${subCardBg}`}>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">Your Personal Progress</span>
              <span className="font-mono font-semibold text-[#00D2B1]">
                {completedCount} of {allLessons.length}
              </span>
            </div>

            <svg viewBox="0 0 200 104" className="mx-auto mt-2 h-24 w-48" aria-hidden="true">
              <path
                d="M 20 92 A 80 80 0 0 1 180 92"
                fill="none"
                stroke={isDark ? "#1E2423" : "#E2E8F0"}
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M 20 92 A 80 80 0 0 1 180 92"
                fill="none"
                stroke="#00D2B1"
                strokeWidth="16"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={100 - pct}
              />
              <text
                x="100"
                y="84"
                textAnchor="middle"
                fill="#00D2B1"
                fontSize="20"
                fontWeight="700"
                fontFamily="monospace"
              >
                {pct}%
              </text>
            </svg>

            {nextLesson && (
              <button
                type="button"
                onClick={() => {
                  const pIdx = phases.findIndex((p) => p.id === nextLesson.phase.id);
                  if (pIdx >= 0) setSelectedPhaseIdx(pIdx);
                  setSelectedLessonId(nextLesson.lesson.id);
                }}
                className="mt-1 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-[#00D2B1] px-3 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
              >
                <span className="truncate">Continue: {nextLesson.lesson.title}</span>
                <ChevronRight size={14} className="shrink-0" />
              </button>
            )}
          </div>
        </div>

        {/* Phase 1 to Phase 4 Selector */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((ph, idx) => {
            const doneInPhase = ph.lessons.filter((l) =>
              completedLessons.includes(l.title)
            ).length;
            const active = idx === selectedPhaseIdx;
            return (
              <button
                key={ph.id}
                type="button"
                onClick={() => selectPhase(idx)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#00D2B1] bg-[#00D2B1]/[0.08]"
                    : `${subCardBg} hover:border-[#00D2B1]/35`
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[#00D2B1]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers size={13} />
                    Phase {ph.phaseNumber}
                  </span>
                  <span className="font-mono">
                    {doneInPhase}/{ph.lessons.length}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold">{ph.title.replace(/^Phase \d+:\s*/, "")}</p>
                <p className={`mt-1 line-clamp-2 text-xs leading-5 ${mutedText}`}>
                  {ph.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className={`rounded-3xl border p-5 lg:col-span-4 ${cardBg}`}>
          <h2 className="text-sm font-semibold">{activePhase.title}</h2>
          <p className={`mt-1 text-xs leading-5 ${mutedText}`}>{activePhase.description}</p>

          <div className="mt-4 space-y-2">
            {activePhase.lessons.map((lesson, lIdx) => {
              const done = completedLessons.includes(lesson.title);
              const selected = activeEntry?.lesson.id === lesson.id;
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
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="font-mono text-[10px] text-[#00D2B1]">
                      PHASE {activePhase.phaseNumber} · LESSON 0{lIdx + 1}
                    </p>
                    <p className="mt-0.5 text-xs font-medium leading-5 sm:text-sm">{lesson.title}</p>
                    <span className={`inline-flex items-center gap-1 text-[11px] ${subtleText}`}>
                      <Clock size={11} />
                      {lesson.readTime}
                    </span>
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
        </aside>

        <article className={`flex flex-col justify-between rounded-3xl border p-6 lg:col-span-8 ${cardBg}`}>
          {activeEntry ? (
            <>
              <div>
                <div className="flex items-center justify-between text-xs text-[#00D2B1]">
                  <span>{activeEntry.phase.title}</span>
                  <span className={subtleText}>{activeEntry.lesson.readTime}</span>
                </div>

                <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
                  {activeEntry.lesson.title}
                </h2>
                <p className={`mt-2 text-sm leading-6 ${mutedText}`}>{activeEntry.lesson.summary}</p>

                <div className={`mt-5 rounded-2xl border p-4 ${subCardBg}`}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
                    Key Points
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-6">
                    {activeEntry.lesson.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D2B1]" />
                        <span className={mutedText}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={`mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
                <button
                  type="button"
                  onClick={() => void toggleLesson(activeEntry.lesson.title)}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-medium transition ${
                    isDone
                      ? "border-[#00D2B1]/40 bg-[#00D2B1]/15 text-[#00D2B1]"
                      : `${subCardBg} hover:border-[#00D2B1]/40`
                  }`}
                >
                  <CheckCircle2 size={15} />
                  <span>{isDone ? "Completed" : "Mark complete"}</span>
                </button>

                {nextLesson && (
                  <button
                    type="button"
                    onClick={async () => {
                      if (!isDone) await toggleLesson(activeEntry.lesson.title);
                      const pIdx = phases.findIndex((p) => p.id === nextLesson.phase.id);
                      if (pIdx >= 0) setSelectedPhaseIdx(pIdx);
                      setSelectedLessonId(nextLesson.lesson.id);
                    }}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
                  >
                    <span>Next lesson</span>
                    <ChevronRight size={15} />
                  </button>
                )}
              </div>
            </>
          ) : null}
        </article>
      </div>
    </div>
  );
}
