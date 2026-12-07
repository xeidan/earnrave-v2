"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  Layers,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";
import type { SimpleLesson, SimplePhase } from "./course-types";

export function PhaseTrackView({
  title,
  subtitle,
  badgeText,
  phases,
  basePath,
  resources = [],
}: {
  title: string;
  subtitle: string;
  badgeText: string;
  phases: SimplePhase[];
  basePath: string;
  resources?: SimpleLesson[];
}) {
  const { isDark, completedLessons } = useDashboard();

  const isComplete = (lesson: SimpleLesson) =>
    completedLessons.includes(lesson.id) ||
    completedLessons.includes(lesson.title);

  const allLessons = phases.flatMap((phase) => phase.lessons);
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
      <section className={`rounded-3xl border p-5 sm:p-7 ${card}`}>
        <Link
          href="/dashboard/learn"
          className={`inline-flex items-center gap-2 text-xs transition hover:text-[#00D2B1] ${muted}`}
        >
          <ArrowLeft size={14} />
          Back to Academy
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#00D2B1]/10 px-3 py-1.5 text-xs font-semibold text-[#00D2B1]">
            {badgeText}
          </span>
          <span className={`text-xs ${muted}`}>
            {allLessons.length} lessons · {phases.length} phases
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className={`mt-2 max-w-2xl text-sm leading-7 ${muted}`}>
          {subtitle}
        </p>

        <div className={`mt-6 rounded-2xl border p-4 ${inner}`}>
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-medium">Your course progress</span>
            <span className="font-semibold tabular-nums text-[#00D2B1]">
              {completedCount} of {allLessons.length} lessons
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-700/20">
            <div
              className="h-full rounded-full bg-[#00D2B1] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className={`mt-2 text-right text-xs ${muted}`}>
            {progress}% complete
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#00D2B1]">
            Your curriculum
          </p>
          <h2 className="mt-1 text-xl font-semibold">Four phases. One learning path.</h2>
          <p className={`mt-1 text-sm ${muted}`}>
            Work through each phase and build your understanding step by step.
          </p>
        </div>

        <div className="space-y-3">
          {phases.map((phase) => {
            const done = phase.lessons.filter(isComplete).length;
            const total = phase.lessons.length;
            const percent = total ? Math.round((done / total) * 100) : 0;

            return (
              <Link
                key={phase.id}
                href={`${basePath}/phase-${phase.phaseNumber}`}
                className={`group block rounded-2xl border p-5 transition hover:border-[#00D2B1]/50 ${card}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#00D2B1]">
                    <Layers size={15} />
                    PHASE 0{phase.phaseNumber}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs ${muted}`}>
                      {done}/{total} complete
                    </span>
                    {percent === 100 ? (
                      <CheckCircle2 size={18} className="text-[#00D2B1]" />
                    ) : (
                      <ArrowRight size={18} className={`${muted} transition group-hover:translate-x-1 group-hover:text-[#00D2B1]`} />
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-base font-semibold">
                  {phase.title.replace(/^Phase \d+:\s*/, "")}
                </h3>
                <p className={`mt-1.5 max-w-3xl text-sm leading-6 ${muted}`}>
                  {phase.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs">
                  <BookOpen size={13} className="text-[#00D2B1]" />
                  <span className={muted}>{total} lessons</span>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-700/20">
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

      {resources.length > 0 && (
        <section className={`rounded-3xl border p-5 sm:p-6 ${card}`}>
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-[#00D2B1]" />
            <h2 className="font-semibold">Course resources</h2>
          </div>
          <p className={`mt-1 text-sm ${muted}`}>
            Extra material to help you review the course.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {resources.map((resource) => (
              <article key={resource.id} className={`rounded-2xl border p-4 ${inner}`}>
                <h3 className="text-sm font-medium">{resource.title}</h3>
                <p className={`mt-1 text-xs leading-5 ${muted}`}>
                  {resource.summary}
                </p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-[#00D2B1]">
                  <Clock3 size={12} />
                  {resource.readTime}
                </p>
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-semibold text-[#00D2B1]">
                    Open resource
                  </summary>
                  <ul className={`mt-3 space-y-2 text-sm leading-6 ${muted}`}>
                    {resource.points.map((point, index) => (
                      <li key={`${resource.id}-${index}`}>{point}</li>
                    ))}
                  </ul>
                </details>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
