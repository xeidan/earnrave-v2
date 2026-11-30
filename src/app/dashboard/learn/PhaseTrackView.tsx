"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";
import type { SimplePhase } from "./tracksData";
import { FOREX_RESOURCES } from "./tracksData";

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
  const { isDark, completedLessons } = useDashboard();

  const allLessons = useMemo(
    () => phases.flatMap((phase) => phase.lessons),
    [phases]
  );

  const completedCount = allLessons.filter((lesson) =>
    completedLessons.includes(lesson.title)
  ).length;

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
    <div className="space-y-6">
      <section className={`rounded-3xl border p-5 sm:p-7 ${card}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dashboard/learn"
            className={`text-xs transition hover:text-[#00D2B1] ${muted}`}
          >
            ← Back to Learn
          </Link>
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs text-amber-300">
            {badgeText}
          </span>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00D2B1]">
            Learning path
          </p>
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">
            {title}
          </h1>
          <p className={`mt-2 max-w-2xl text-sm leading-6 ${muted}`}>
            {subtitle}
          </p>
        </div>

        <div className={`mt-6 rounded-2xl border p-4 ${inner}`}>
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium">Your course progress</span>
            <span className="font-mono font-semibold text-[#00D2B1]">
              {completedCount}/{allLessons.length} lessons
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-700/30">
            <div
              className="h-full rounded-full bg-[#00D2B1] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className={`mt-2 text-right text-xs ${muted}`}>
            {progress}% complete
          </p>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Course phases</h2>
          <p className={`mt-1 text-sm ${muted}`}>
            Complete each phase in order. Select a phase to view its lessons.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {phases.map((phase) => {
            const done = phase.lessons.filter((lesson) =>
              completedLessons.includes(lesson.title)
            ).length;

            const percent = phase.lessons.length
              ? Math.round((done / phase.lessons.length) * 100)
              : 0;

            return (
              <Link
                key={phase.id}
                href={`/dashboard/learn/forex/phase-${phase.phaseNumber}`}
                className={`group rounded-3xl border p-5 transition hover:border-[#00D2B1]/50 ${card}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-semibold text-[#00D2B1]">
                    <Layers size={15} />
                    PHASE 0{phase.phaseNumber}
                  </span>
                  {percent === 100 ? (
                    <CheckCircle2 size={18} className="text-[#00D2B1]" />
                  ) : (
                    <ArrowRight
                      size={18}
                      className={`${muted} transition group-hover:translate-x-1 group-hover:text-[#00D2B1]`}
                    />
                  )}
                </div>

                <h3 className="mt-4 text-lg font-semibold">
                  {phase.title.replace(/^Phase \d+:\s*/, "")}
                </h3>

                <p className={`mt-2 min-h-12 text-sm leading-6 ${muted}`}>
                  {phase.description}
                </p>

                <div className="mt-5 flex items-center justify-between text-xs">
                  <span className={`flex items-center gap-1.5 ${muted}`}>
                    <BookOpen size={13} />
                    {phase.lessons.length} lessons
                  </span>
                  <span className="font-mono text-[#00D2B1]">
                    {done}/{phase.lessons.length} complete
                  </span>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-700/30">
                  <div
                    className="h-full rounded-full bg-[#00D2B1]"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={`rounded-3xl border p-5 sm:p-6 ${card}`}>
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-[#00D2B1]" />
          <h2 className="font-semibold">Course resources</h2>
        </div>
        <p className={`mt-1 text-sm ${muted}`}>
          Use these materials to test and review what you have learned.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {FOREX_RESOURCES.map((resource) => (
            <div
              key={resource.id}
              className={`rounded-2xl border p-4 ${inner}`}
            >
              <p className="text-sm font-medium">{resource.title}</p>
              <p className={`mt-1 text-xs ${muted}`}>
                {resource.summary}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-[#00D2B1]">
                <Clock size={12} />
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
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
