"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  GraduationCap,
  ListChecks,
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

  useEffect(() => {
    setSelectedIndex(0);
  }, [phaseNumber]);

  const lessons = phase?.lessons ?? [];
  const activeLesson = lessons[selectedIndex];

  const isComplete = (lesson: (typeof lessons)[number]) =>
    completedLessons.includes(lesson.id) ||
    completedLessons.includes(lesson.title);

  const completedCount = lessons.filter(isComplete).length;
  const progress = lessons.length
    ? Math.round((completedCount / lessons.length) * 100)
    : 0;

  const previousPhase = FOREX_PHASES.find(
    (item) => item.phaseNumber === phaseNumber - 1
  );

  const nextPhase = FOREX_PHASES.find(
    (item) => item.phaseNumber === phaseNumber + 1
  );

  const card = isDark
    ? "border-white/[0.08] bg-[#0C0F0F]"
    : "border-slate-200 bg-white shadow-sm";

  const inner = isDark
    ? "border-white/[0.07] bg-[#090C0B]"
    : "border-slate-200 bg-slate-50";

  const muted = isDark ? "text-neutral-400" : "text-slate-600";
  const bodyText = isDark ? "text-neutral-300" : "text-slate-700";

  if (!phase) {
    return (
      <section className={`rounded-3xl border p-8 ${card}`}>
        <h1 className="text-xl font-semibold">Phase not found</h1>
        <p className={`mt-2 text-sm ${muted}`}>
          This phase does not exist in the Forex beginner course.
        </p>
        <Link
          href="/dashboard/learn/forex"
          className="mt-5 inline-flex items-center gap-2 text-sm text-[#00D2B1]"
        >
          <ArrowLeft size={15} />
          Return to Forex course
        </Link>
      </section>
    );
  }

  const isDone = activeLesson ? isComplete(activeLesson) : false;
  const previousLesson = selectedIndex > 0 ? lessons[selectedIndex - 1] : null;
  const nextLesson =
    selectedIndex < lessons.length - 1 ? lessons[selectedIndex + 1] : null;

  return (
    <main className="space-y-5">
      <section className={`rounded-3xl border p-5 sm:p-7 ${card}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dashboard/learn/forex"
            className={`inline-flex items-center gap-2 text-xs hover:text-[#00D2B1] ${muted}`}
          >
            <ArrowLeft size={14} />
            Forex Beginner Class
          </Link>
          <span className="text-xs font-semibold tracking-wider text-[#00D2B1]">
            PHASE 0{phaseNumber} OF 04
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
          <GraduationCap size={15} />
          Your learning path
        </div>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          {phase.title.replace(/^Phase \d+:\s*/, "")}
        </h1>

        <p className={`mt-2 max-w-2xl text-sm leading-7 ${muted}`}>
          {phase.description}
        </p>

        <div className={`mt-6 rounded-2xl border p-4 ${inner}`}>
          <div className="flex items-center justify-between gap-3 text-xs">
            <span>Phase progress</span>
            <span className="font-semibold tabular-nums text-[#00D2B1]">
              {completedCount}/{lessons.length} lessons
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-700/20">
            <div
              className="h-full rounded-full bg-[#00D2B1] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className={`rounded-3xl border p-4 sm:p-5 ${card}`}>
          <div className="flex items-center gap-2">
            <ListChecks size={17} className="text-[#00D2B1]" />
            <h2 className="text-sm font-semibold">Lessons in this phase</h2>
          </div>

          <p className={`mt-1 text-xs leading-5 ${muted}`}>
            Select a lesson. Your progress is saved as you complete it.
          </p>

          <div className="mt-4 space-y-2">
            {lessons.map((lesson, index) => {
              const done = isComplete(lesson);
              const selected = index === selectedIndex;

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-current={selected ? "step" : undefined}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    selected
                      ? "border-[#00D2B1]/50 bg-[#00D2B1]/[0.08]"
                      : `${inner} hover:border-[#00D2B1]/30`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-wider text-[#00D2B1]">
                      LESSON 0{index + 1}
                    </span>
                    {done ? (
                      <CheckCircle2 size={15} className="text-[#00D2B1]" />
                    ) : (
                      <Circle size={15} className={muted} />
                    )}
                  </div>

                  <p className="mt-2 text-sm font-medium leading-5">
                    {lesson.title}
                  </p>

                  <span className={`mt-2 flex items-center gap-1.5 text-[11px] ${muted}`}>
                    <Clock3 size={11} />
                    {lesson.readTime}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <article className={`min-w-0 rounded-3xl border p-5 sm:p-7 ${card}`}>
          {activeLesson && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wider text-[#00D2B1]">
                  PHASE 0{phaseNumber} · LESSON 0{selectedIndex + 1}
                </span>
                <span className={`flex items-center gap-1.5 text-xs ${muted}`}>
                  <Clock3 size={13} />
                  {activeLesson.readTime}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold leading-tight">
                {activeLesson.title}
              </h2>

              <p className={`mt-3 text-sm leading-7 ${muted}`}>
                {activeLesson.summary}
              </p>

              <div className={`mt-6 rounded-2xl border p-4 sm:p-6 ${inner}`}>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
                  <BookOpen size={15} />
                  Lesson material
                </div>

                <div className={`mt-5 space-y-5 ${bodyText}`}>
                  {activeLesson.points.map((point, index) => (
                    <div key={`${activeLesson.id}-${index}`} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D2B1]" />
                      <p className="min-w-0 text-sm leading-7">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`mt-5 rounded-2xl border p-4 ${inner}`}>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00D2B1]">
                  <GraduationCap size={15} />
                  Remember
                </div>
                <p className={`mt-2 text-sm leading-6 ${bodyText}`}>
                  Take your time with this lesson. Make sure you can explain
                  the main idea in your own words before moving forward.
                </p>
              </div>

              <div className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
                <button
                  type="button"
                  onClick={() => void toggleLesson(activeLesson.id)}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition ${
                    isDone
                      ? "border-[#00D2B1]/40 bg-[#00D2B1]/10 text-[#00D2B1]"
                      : `${inner} hover:border-[#00D2B1]/40`
                  }`}
                >
                  <CheckCircle2 size={15} />
                  {isDone ? "Completed — undo" : "Mark lesson complete"}
                </button>

                <div className="flex flex-wrap gap-2">
                  {previousLesson && (
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((value) => value - 1)}
                      className={`inline-flex h-10 items-center gap-1 rounded-xl border px-3 text-xs ${inner}`}
                    >
                      <ArrowLeft size={14} />
                      Previous
                    </button>
                  )}

                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((value) => value + 1)}
                      className="inline-flex h-10 items-center gap-1 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
                    >
                      Next lesson
                      <ArrowRight size={14} />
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
            <ArrowLeft size={15} />
            Previous phase
          </Link>
        ) : (
          <span />
        )}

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
            Back to course overview
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </main>
  );
}
