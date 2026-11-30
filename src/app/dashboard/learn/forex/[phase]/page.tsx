"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useDashboard } from "../../../DashboardContext";
import { FOREX_PHASES } from "../../tracksData";

export default function ForexPhasePage() {
  const params = useParams<{ phase: string }>();
  const phaseNumber = Number(params.phase?.replace("phase-", ""));

  const phase = FOREX_PHASES.find(
    (item) => item.phaseNumber === phaseNumber
  );

  const { isDark, completedLessons, toggleLesson } = useDashboard();

  const [selectedIndex, setSelectedIndex] = useState(0);

  const lessons = phase?.lessons ?? [];
  const activeLesson = lessons[selectedIndex];

  const allLessons = useMemo(
    () => FOREX_PHASES.flatMap((item) => item.lessons),
    []
  );

  const completedCount = lessons.filter((lesson) =>
    completedLessons.includes(lesson.title)
  ).length;

  const progress = lessons.length
    ? Math.round((completedCount / lessons.length) * 100)
    : 0;

  const isDone = activeLesson
    ? completedLessons.includes(activeLesson.title)
    : false;

  const card = isDark
    ? "border-white/[0.08] bg-[#0C0F0F]"
    : "border-slate-200 bg-white shadow-sm";

  const inner = isDark
    ? "border-white/[0.07] bg-[#090C0B]"
    : "border-slate-200 bg-slate-50";

  const muted = isDark ? "text-neutral-400" : "text-slate-600";

  if (!phase) {
    return (
      <div className={`rounded-3xl border p-8 ${card}`}>
        <h1 className="text-xl font-semibold">Phase not found</h1>
        <p className={`mt-2 text-sm ${muted}`}>
          This Forex phase does not exist.
        </p>
        <Link
          href="/dashboard/learn/forex"
          className="mt-5 inline-flex items-center gap-2 text-sm text-[#00D2B1]"
        >
          <ArrowLeft size={15} />
          Return to Forex course
        </Link>
      </div>
    );
  }

  const previousPhase = FOREX_PHASES.find(
    (item) => item.phaseNumber === phaseNumber - 1
  );

  const nextPhase = FOREX_PHASES.find(
    (item) => item.phaseNumber === phaseNumber + 1
  );

  const globalIndex = activeLesson
    ? allLessons.findIndex((lesson) => lesson.id === activeLesson.id)
    : -1;

  const previousLesson = globalIndex > 0
    ? allLessons[globalIndex - 1]
    : null;

  const nextLesson = globalIndex >= 0 && globalIndex < allLessons.length - 1
    ? allLessons[globalIndex + 1]
    : null;

  const moveToLesson = (lessonId: string) => {
    const targetPhase = FOREX_PHASES.find((item) =>
      item.lessons.some((lesson) => lesson.id === lessonId)
    );

    if (!targetPhase) return;

    if (targetPhase.phaseNumber !== phaseNumber) {
      window.location.href =
        `/dashboard/learn/forex/phase-${targetPhase.phaseNumber}`;
      return;
    }

    const index = targetPhase.lessons.findIndex(
      (lesson) => lesson.id === lessonId
    );

    if (index >= 0) setSelectedIndex(index);
  };

  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-5 sm:p-7 ${card}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dashboard/learn/forex"
            className={`inline-flex items-center gap-2 text-xs ${muted} hover:text-[#00D2B1]`}
          >
            <ArrowLeft size={14} />
            Forex course
          </Link>

          <span className="text-xs font-semibold text-[#00D2B1]">
            PHASE 0{phaseNumber} OF 04
          </span>
        </div>

        <h1 className="mt-5 text-2xl font-semibold sm:text-3xl">
          {phase.title.replace(/^Phase \d+:\s*/, "")}
        </h1>

        <p className={`mt-2 max-w-2xl text-sm leading-6 ${muted}`}>
          {phase.description}
        </p>

        <div className={`mt-6 rounded-2xl border p-4 ${inner}`}>
          <div className="flex items-center justify-between text-xs">
            <span>Phase progress</span>
            <span className="font-mono text-[#00D2B1]">
              {completedCount}/{lessons.length} lessons
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-700/30">
            <div
              className="h-full rounded-full bg-[#00D2B1]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className={`rounded-3xl border p-5 lg:col-span-4 ${card}`}>
          <h2 className="text-sm font-semibold">Lessons in this phase</h2>
          <p className={`mt-1 text-xs ${muted}`}>
            Select a lesson to start learning.
          </p>

          <div className="mt-4 space-y-2">
            {lessons.map((lesson, index) => {
              const done = completedLessons.includes(lesson.title);
              const selected = index === selectedIndex;

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    selected
                      ? "border-[#00D2B1]/60 bg-[#00D2B1]/[0.08]"
                      : `${inner} hover:border-[#00D2B1]/30`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-[#00D2B1]">
                      LESSON 0{index + 1}
                    </span>
                    {done ? (
                      <CheckCircle2 size={16} className="text-[#00D2B1]" />
                    ) : (
                      <Circle size={16} className={muted} />
                    )}
                  </div>

                  <p className="mt-2 text-sm font-medium leading-5">
                    {lesson.title}
                  </p>

                  <span className={`mt-2 flex items-center gap-1 text-[11px] ${muted}`}>
                    <Clock size={11} />
                    {lesson.readTime}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <article className={`rounded-3xl border p-5 sm:p-7 lg:col-span-8 ${card}`}>
          {activeLesson && (
            <>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#00D2B1]">
                  PHASE 0{phaseNumber} · LESSON 0{selectedIndex + 1}
                </span>
                <span className={`text-xs ${muted}`}>
                  {activeLesson.readTime}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold sm:text-2xl">
                {activeLesson.title}
              </h2>

              <p className={`mt-2 text-sm leading-6 ${muted}`}>
                {activeLesson.summary}
              </p>

              <div className={`mt-6 rounded-2xl border p-4 sm:p-5 ${inner}`}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
                  Lesson content
                </h3>

                <div className={`mt-4 space-y-4 text-sm leading-7 ${muted}`}>
                  {activeLesson.points.map((point, index) => (
                    <p key={`${activeLesson.id}-${index}`}>{point}</p>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => void toggleLesson(activeLesson.title)}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-medium ${
                    isDone
                      ? "border-[#00D2B1]/40 bg-[#00D2B1]/10 text-[#00D2B1]"
                      : `${inner} hover:border-[#00D2B1]/40`
                  }`}
                >
                  <CheckCircle2 size={15} />
                  {isDone ? "Completed" : "Mark complete"}
                </button>

                <div className="flex flex-wrap gap-2">
                  {previousLesson && (
                    <button
                      type="button"
                      onClick={() => moveToLesson(previousLesson.id)}
                      className={`inline-flex h-10 items-center gap-1 rounded-xl border px-3 text-xs ${inner}`}
                    >
                      <ChevronLeft size={14} />
                      Previous
                    </button>
                  )}

                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => moveToLesson(nextLesson.id)}
                      className="inline-flex h-10 items-center gap-1 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] hover:bg-[#4AE6CD]"
                    >
                      Next lesson
                      <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </article>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {previousPhase ? (
          <Link
            href={`/dashboard/learn/forex/phase-${previousPhase.phaseNumber}`}
            className={`inline-flex items-center gap-2 text-sm ${muted} hover:text-[#00D2B1]`}
          >
            <ChevronLeft size={16} />
            Previous phase
          </Link>
        ) : <span />}

        {nextPhase ? (
          <Link
            href={`/dashboard/learn/forex/phase-${nextPhase.phaseNumber}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00D2B1] px-4 py-2.5 text-sm font-semibold text-[#04110E]"
          >
            Next phase
            <ArrowRight size={15} />
          </Link>
        ) : (
          <Link
            href="/dashboard/learn/forex"
            className="inline-flex items-center gap-2 rounded-xl bg-[#00D2B1] px-4 py-2.5 text-sm font-semibold text-[#04110E]"
          >
            Back to course
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
