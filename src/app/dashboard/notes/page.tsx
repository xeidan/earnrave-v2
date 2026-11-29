"use client";

import { EmptyPortfolioState, useDashboard } from "../DashboardContext";

export default function NotesPage() {
  const { isDark, activePortfolio, notesText, setNotesText, notesSavedAt, saveNotes } = useDashboard();
  if (!activePortfolio) return <EmptyPortfolioState />;

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.06] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  return (
    <div className={`rounded-2xl border p-5 sm:p-8 ${cardBg}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">NOTES · PLAYBOOK & OUTLOOK</p>
          <h1 className="mt-1 text-2xl font-semibold">Trading Rules & Session Notes</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xs ${subtleText}`}>{notesSavedAt}</span>
          <button
            type="button"
            onClick={saveNotes}
            className="inline-flex h-9 items-center rounded-xl bg-[#00D2B1] px-4 text-xs font-medium text-[#04110E] transition hover:bg-[#4AE6CD]"
          >
            Save notes
          </button>
        </div>
      </div>
      <textarea
        value={notesText}
        onChange={(e) => setNotesText(e.target.value)}
        rows={10}
        className={`mt-5 w-full rounded-2xl border p-4 font-mono text-xs leading-6 outline-none transition focus:border-[#00D2B1] sm:text-sm ${subCardBg}`}
      />
    </div>
  );
}
