"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";
import { CURRICULUM_MODULES } from "./curriculum";

export default function EducationPage() {
  const { isDark, completedLessons, toggleLesson } = useDashboard();

  const [selectedModuleId, setSelectedModuleId] = useState(CURRICULUM_MODULES[0].id);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const activeModule = useMemo(
    () => CURRICULUM_MODULES.find((m) => m.id === selectedModuleId) ?? CURRICULUM_MODULES[0],
    [selectedModuleId]
  );

  const activeLesson =
    activeModule.lessons[selectedLessonIndex] ?? activeModule.lessons[0];

  const allLessonTitles = useMemo(
    () => CURRICULUM_MODULES.flatMap((m) => m.lessons.map((l) => l.title)),
    []
  );

  const completedCount = useMemo(
    () => allLessonTitles.filter((title) => completedLessons.includes(title)).length,
    [allLessonTitles, completedLessons]
  );

  const progressPct =
    allLessonTitles.length > 0
      ? Math.round((completedCount / allLessonTitles.length) * 100)
      : 0;

  const isLessonComplete = completedLessons.includes(activeLesson.title);

  const cardBg = isDark
    ? "border-white/[0.08] bg-[#0C0F0F]"
    : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark
    ? "border-white/[0.07] bg-[#090C0B]"
    : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  const handleSelectModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    setSelectedLessonIndex(0);
    setSelectedOption(null);
    setQuizSubmitted(false);
  };

  const handleNextLesson = async () => {
    if (!isLessonComplete) {
      await toggleLesson(activeLesson.title);
    }

    if (selectedLessonIndex < activeModule.lessons.length - 1) {
      setSelectedLessonIndex((prev) => prev + 1);
      return;
    }

    const currentModIdx = CURRICULUM_MODULES.findIndex((m) => m.id === activeModule.id);
    if (currentModIdx >= 0 && currentModIdx < CURRICULUM_MODULES.length - 1) {
      handleSelectModule(CURRICULUM_MODULES[currentModIdx + 1].id);
    }
  };

  return (
    <div className="space-y-6">
      {/* TOP ACADEMY OVERVIEW & PROGRESS */}
      <section className={`rounded-3xl border p-5 sm:p-7 ${cardBg}`}>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#00D2B1]/10 px-3 py-1 text-xs font-medium text-[#00D2B1]">
              <BookOpen size={13} />
              EarnRave Trading Academy
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Structured path to disciplined execution
            </h1>
            <p className={`mt-1.5 max-w-2xl text-sm leading-6 ${mutedText}`}>
              Work through market mechanics, chart structure, fractional risk rules, and funded
              account preparation. Your progress syncs automatically to your workspace.
            </p>
          </div>

          <div className={`w-full rounded-2xl border p-4 lg:w-80 ${subCardBg}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={mutedText}>Curriculum Progress</span>
              <span className="font-mono font-semibold text-[#00D2B1]">
                {completedCount}/{allLessonTitles.length} lessons ({progressPct}%)
              </span>
            </div>
            <div
              className={`mt-2.5 h-2 w-full overflow-hidden rounded-full ${
                isDark ? "bg-white/[0.08]" : "bg-slate-200"
              }`}
            >
              <div
                className="h-full rounded-full bg-[#00D2B1] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className={`mt-2 text-[11px] ${subtleText}`}>
              {progressPct === 100
                ? "All modules completed — ready for funded evaluation prep."
                : "Complete every lesson and checkpoint quiz to finish the track."}
            </p>
          </div>
        </div>

        {/* MODULE SELECTOR CARDS */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {CURRICULUM_MODULES.map((mod) => {
            const modDoneCount = mod.lessons.filter((l) =>
              completedLessons.includes(l.title)
            ).length;
            const isSelected = mod.id === activeModule.id;
            const allModDone = modDoneCount === mod.lessons.length;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(mod.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? "border-[#00D2B1] bg-[#00D2B1]/[0.08]"
                    : isDark
                      ? "border-white/[0.08] bg-[#090C0B] hover:border-white/[0.18]"
                      : "border-slate-200/90 bg-slate-50/70 hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#00D2B1]">
                      MODULE {mod.number}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${
                        allModDone
                          ? "bg-[#00D2B1]/15 text-[#00D2B1]"
                          : isDark
                            ? "bg-white/[0.06] text-neutral-300"
                            : "bg-slate-200/80 text-slate-700"
                      }`}
                    >
                      {allModDone ? "Completed" : mod.level}
                    </span>
                  </div>
                  <h2 className="mt-2 text-sm font-semibold">{mod.title}</h2>
                  <p className={`mt-1 line-clamp-2 text-xs leading-5 ${mutedText}`}>
                    {mod.description}
                  </p>
                </div>

                <div className={`mt-4 flex items-center justify-between border-t pt-2.5 text-[11px] ${isDark ? "border-white/[0.06]" : "border-slate-200/80"}`}>
                  <span className={`inline-flex items-center gap-1 ${subtleText}`}>
                    <Clock size={12} />
                    {mod.duration}
                  </span>
                  <span className="font-mono font-medium text-[#00D2B1]">
                    {modDoneCount}/{mod.lessons.length} done
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* MAIN TWO-COLUMN LESSON READER & CHECKPOINT */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: LESSON LIST + MODULE CHECKPOINT QUIZ */}
        <div className="space-y-6 lg:col-span-5">
          <section className={`rounded-3xl border p-5 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#00D2B1]">
                  Module {activeModule.number} · {activeModule.level}
                </p>
                <h2 className="mt-1 text-lg font-semibold">{activeModule.title}</h2>
              </div>
              <span className={`text-xs ${subtleText}`}>{activeModule.duration}</span>
            </div>

            <div className="mt-4 space-y-2">
              {activeModule.lessons.map((lesson, idx) => {
                const done = completedLessons.includes(lesson.title);
                const current = idx === selectedLessonIndex;

                return (
                  <div
                    key={lesson.title}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                      current
                        ? "border-[#00D2B1]/60 bg-[#00D2B1]/[0.07]"
                        : `${subCardBg} hover:border-[#00D2B1]/30`
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedLessonIndex(idx)}
                      className="flex min-w-0 flex-1 items-start gap-3 text-left"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-xs text-[#00D2B1]">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium leading-5 sm:text-sm">
                          {lesson.title}
                        </p>
                        <span className={`text-[11px] ${subtleText}`}>{lesson.duration}</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => void toggleLesson(lesson.title)}
                      title={done ? "Mark as incomplete" : "Mark as complete"}
                      aria-label={done ? "Mark lesson incomplete" : "Mark lesson complete"}
                      className="shrink-0 rounded-lg p-1 text-[#00D2B1] transition hover:bg-[#00D2B1]/10"
                    >
                      {done ? <CheckCircle2 size={18} /> : <Circle size={18} className={subtleText} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* MODULE KNOWLEDGE CHECK */}
          <section className={`rounded-3xl border p-5 ${cardBg}`}>
            <div className="flex items-center gap-2 text-xs font-medium text-[#00D2B1]">
              <HelpCircle size={15} />
              <span>Module {activeModule.number} Checkpoint Quiz</span>
            </div>
            <p className="mt-2.5 text-sm font-medium leading-6">
              {activeModule.quiz.question}
            </p>

            <div className="mt-3.5 space-y-2">
              {activeModule.quiz.options.map((opt, idx) => {
                const picked = selectedOption === idx;
                const isCorrect = idx === activeModule.quiz.correctIndex;

                let stateStyle = subCardBg;
                if (quizSubmitted && isCorrect) {
                  stateStyle = "border-[#00D2B1] bg-[#00D2B1]/15 text-[#00D2B1]";
                } else if (quizSubmitted && picked && !isCorrect) {
                  stateStyle = "border-amber-400 bg-amber-400/15 text-amber-300";
                } else if (picked) {
                  stateStyle = "border-[#00D2B1]/60 bg-[#00D2B1]/[0.08]";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSelectedOption(idx);
                      setQuizSubmitted(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${stateStyle}`}
                  >
                    <span>{opt}</span>
                    {quizSubmitted && isCorrect && <CheckCircle2 size={15} />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={selectedOption === null}
              onClick={() => setQuizSubmitted(true)}
              className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#00D2B1] text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check answer
            </button>

            {quizSubmitted && (
              <div className="mt-3 rounded-xl border border-[#00D2B1]/30 bg-[#00D2B1]/[0.06] p-3 text-xs leading-5">
                <span className="font-semibold text-[#00D2B1]">
                  {selectedOption === activeModule.quiz.correctIndex ? "Correct: " : "Review: "}
                </span>
                {activeModule.quiz.explanation}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT: ACTIVE LESSON READER */}
        <article className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 lg:col-span-7 ${cardBg}`}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4 border-white/[0.07]">
              <div className="flex items-center gap-2 text-xs text-[#00D2B1]">
                <Sparkles size={14} />
                <span>
                  Lesson {selectedLessonIndex + 1} of {activeModule.lessons.length}
                </span>
              </div>
              <span className={`inline-flex items-center gap-1 text-xs ${subtleText}`}>
                <Clock size={13} />
                {activeLesson.duration} read
              </span>
            </div>

            <h2 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
              {activeLesson.title}
            </h2>
            <p className={`mt-2 text-sm leading-6 ${mutedText}`}>{activeLesson.summary}</p>

            <div className="mt-6 space-y-4">
              {activeLesson.sections.map((sec) => (
                <div key={sec.heading} className={`rounded-2xl border p-4 sm:p-5 ${subCardBg}`}>
                  <h3 className="text-sm font-semibold text-[#00D2B1]">{sec.heading}</h3>
                  <p className={`mt-2 text-sm leading-6 ${mutedText}`}>{sec.body}</p>
                </div>
              ))}
            </div>

            {/* KEY TAKEAWAY & PRACTICAL ACTION */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#00D2B1]/30 bg-[#00D2B1]/[0.06] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00D2B1]">
                  <Lightbulb size={15} />
                  <span>Key Takeaway</span>
                </div>
                <p className="mt-2 text-xs leading-5">{activeLesson.keyTakeaway}</p>
              </div>

              <div className={`rounded-2xl border p-4 ${subCardBg}`}>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00D2B1]">
                  <Target size={15} />
                  <span>Apply in EarnRave</span>
                </div>
                <p className={`mt-2 text-xs leading-5 ${mutedText}`}>{activeLesson.actionStep}</p>
              </div>
            </div>
          </div>

          {/* LESSON FOOTER CONTROLS */}
          <div className={`mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${isDark ? "border-white/[0.08]" : "border-slate-200"}`}>
            <button
              type="button"
              onClick={() => void toggleLesson(activeLesson.title)}
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-medium transition ${
                isLessonComplete
                  ? "border-[#00D2B1]/40 bg-[#00D2B1]/15 text-[#00D2B1]"
                  : `${subCardBg} hover:border-[#00D2B1]/40`
              }`}
            >
              <Award size={15} />
              {isLessonComplete ? "Completed" : "Mark lesson complete"}
            </button>

            <button
              type="button"
              onClick={() => void handleNextLesson()}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
            >
              <span>{isLessonComplete ? "Next lesson" : "Complete & continue"}</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
