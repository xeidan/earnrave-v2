"use client";

import { useMemo } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { EDUCATION_MODULES, useDashboard } from "../DashboardContext";

export default function EducationPage() {
  const { isDark, completedLessons, toggleLesson } = useDashboard();

  const totalLessons = useMemo(
    () => EDUCATION_MODULES.reduce((sum, mod) => sum + mod.lessons.length, 0),
    []
  );
  const pct = Math.round((completedLessons.length / totalLessons) * 100);

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.06] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">EDUCATION · FREE BEGINNER CLASS</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Trading Foundations ({completedLessons.length}/{totalLessons})
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-500/20">
            <div style={{ width: `${pct}%` }} className="h-full rounded-full bg-[#00D2B1] transition-all duration-500" />
          </div>
          <span className="font-mono text-xs font-medium text-[#00D2B1]">{pct}%</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {EDUCATION_MODULES.map((mod) => {
          const doneCount = mod.lessons.filter((l) => completedLessons.includes(l)).length;
          return (
            <div key={mod.id} className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-[#00D2B1]">
                  MODULE {mod.number} · {mod.duration}
                </span>
                <span className="rounded-full bg-[#00D2B1]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#00D2B1]">
                  {doneCount}/{mod.lessons.length} done
                </span>
              </div>
              <h2 className="mt-2.5 text-lg font-semibold">{mod.title}</h2>
              <div className={`mt-4 space-y-2 border-t pt-4 ${isDark ? "border-white/[0.06]" : "border-slate-100"}`}>
                {mod.lessons.map((lesson) => {
                  const done = completedLessons.includes(lesson);
                  return (
                    <button
                      key={lesson}
                      type="button"
                      onClick={() => toggleLesson(lesson)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                        done ? "border-[#00D2B1]/30 bg-[#00D2B1]/[0.06]" : `${subCardBg} hover:border-[#00D2B1]/30`
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 size={15} className="shrink-0 text-[#00D2B1]" />
                      ) : (
                        <Circle size={15} className={`shrink-0 ${subtleText}`} />
                      )}
                      <span className={done ? `${subtleText} line-through` : isDark ? "text-neutral-200" : "text-slate-700"}>
                        {lesson}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
