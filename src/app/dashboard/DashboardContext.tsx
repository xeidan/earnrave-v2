"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type ThemeMode = "dark" | "light";

export type Portfolio = {
  id: string;
  name: string;
  balance: number;
  riskPct: number;
  isDemo?: boolean;
};

export type TradeEntry = {
  id: string;
  portfolioId?: string;
  pair: string;
  side: "BUY" | "SELL";
  pnl: number;
  rMultiple: number;
  dateKey: string;
  session: "London" | "New York" | "Asian";
  followedRules: boolean;
  note: string;
};

export const INITIAL_PORTFOLIOS: Portfolio[] = [
  { id: "p-100k", name: "$100k Funding Test", balance: 100000, riskPct: 0.75 },
  { id: "p-50k", name: "$50k Step 2 Check", balance: 50000, riskPct: 0.5 },
];

export const DEMO_PORTFOLIO: Portfolio = {
  id: "p-demo",
  name: "Demo Journal",
  balance: 100000,
  riskPct: 0.75,
  isDemo: true,
};

export const SAMPLE_TRADES: TradeEntry[] = [
  { id: "t1", pair: "EUR/USD", side: "BUY", pnl: 2250, rMultiple: 3.0, dateKey: "2026-11-26", session: "London", followedRules: true, note: "Clean pullback into 4H demand ahead of session open." },
  { id: "t2", pair: "XAU/USD", side: "SELL", pnl: -750, rMultiple: -1.0, dateKey: "2026-11-25", session: "New York", followedRules: true, note: "Stopped out cleanly before news spike." },
  { id: "t3", pair: "GBP/JPY", side: "BUY", pnl: 1875, rMultiple: 2.5, dateKey: "2026-11-24", session: "London", followedRules: true, note: "Broke morning range and held above VWAP." },
  { id: "t4", pair: "BTC/USD", side: "BUY", pnl: -1125, rMultiple: -1.5, dateKey: "2026-11-23", session: "New York", followedRules: false, note: "Entered late without waiting for candle close." },
  { id: "t5", pair: "USD/JPY", side: "SELL", pnl: 1500, rMultiple: 2.0, dateKey: "2026-11-20", session: "Asian", followedRules: true, note: "Resistance rejection near range high." },
];

export const EDUCATION_MODULES = [
  {
    id: "mod-01",
    number: "01",
    title: "How Trading Works",
    duration: "25 min",
    lessons: [
      "What currency pairs, gold, and crypto are",
      "How pips, lots, and spreads work",
      "Buying vs. selling in plain English",
    ],
  },
  {
    id: "mod-02",
    number: "02",
    title: "How to Read Price Charts",
    duration: "35 min",
    lessons: [
      "Spotting uptrends, downtrends, and ranges",
      "Marking clean support and resistance zones",
      "Choosing the best time of day to trade",
    ],
  },
  {
    id: "mod-03",
    number: "03",
    title: "How to Protect Your Money",
    duration: "30 min",
    lessons: [
      "Why 0.50% to 0.75% risk keeps you alive",
      "Where to place a logical stop-loss",
      "Avoiding revenge trades after a loss",
    ],
  },
  {
    id: "mod-04",
    number: "04",
    title: "Good Trading Habits",
    duration: "20 min",
    lessons: [
      "Pre-session checklist before opening charts",
      "Logging every trade to spot patterns",
      "Preparing for funded account evaluations",
    ],
  },
];

type DayNotes = Record<string, string>;
type TradesByDate = Record<string, TradeEntry[]>;

type DashboardContextType = {
  userEmail: string | null;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  isDark: boolean;
  portfolios: Portfolio[];
  activePortfolioId: string | null;
  activePortfolio: Portfolio | null;
  setActivePortfolioId: (id: string | null) => void;
  addPortfolio: (name: string, balance: number, riskPct: number) => Promise<void>;
  useDemoMode: () => void;
  trades: TradeEntry[];
  addTrade: (trade: Omit<TradeEntry, "id">) => Promise<void>;
  riskDollars: number;
  dailyCapDollars: number;
  stats: { netPnl: number; wins: number; winRate: number; avgR: string; ruleAdherence: number };
  completedLessons: string[];
  toggleLesson: (lesson: string) => Promise<void>;
  notesText: string;
  setNotesText: (val: string) => void;
  notesSavedAt: string;
  saveNotes: () => Promise<void>;
  selectedDateKey: string;
  setSelectedDateKey: (key: string) => void;
  dayNotes: DayNotes;
  saveNoteForDate: (dateKey: string, note: string) => Promise<void>;
  tradesByDate: TradesByDate;
  setCreateModalOpen: (open: boolean) => void;
  setLogModalOpen: (open: boolean) => void;
  setAiOpen: (open: boolean) => void;
};

const DashboardContext = createContext<DashboardContextType | null>(null);
const STORAGE_KEY = "earnrave_dashboard_v1";

export function DashboardProvider({
  children,
  setCreateModalOpen,
  setLogModalOpen,
  setAiOpen,
}: {
  children: React.ReactNode;
  setCreateModalOpen: (v: boolean) => void;
  setLogModalOpen: (v: boolean) => void;
  setAiOpen: (v: boolean) => void;
}) {
  const supabase = useMemo(() => createClient(), []);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [portfolios, setPortfolios] = useState<Portfolio[]>(INITIAL_PORTFOLIOS);
  const [activePortfolioId, setActivePortfolioIdState] = useState<string | null>(null);
  const [trades, setTrades] = useState<TradeEntry[]>(SAMPLE_TRADES);
  const [completedLessons, setCompletedLessons] = useState<string[]>([
    "What currency pairs, gold, and crypto are",
    "How pips, lots, and spreads work",
  ]);
  const [notesText, setNotesTextState] = useState(
    "Weekly Playbook:\n• Max 2 losses per day, then stop trading.\n• Wait 15 minutes after major news reports.\n• Only take setups with at least 2.5R upside."
  );
  const [notesSavedAt, setNotesSavedAt] = useState("Saved");
  const [selectedDateKey, setSelectedDateKey] = useState("2026-11-26");
  const [dayNotes, setDayNotes] = useState<DayNotes>({});
  const [hydrated, setHydrated] = useState(false);

  // Load daily notes from local storage.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_day_notes`);
      if (saved) setDayNotes(JSON.parse(saved));
    } catch (error) {
      console.error("Could not load daily notes:", error);
    }
  }, []);

  // Load Supabase session & cloud data (fallback to localStorage when logged out)
  useEffect(() => {
    let active = true;

    async function init() {
      const { data: authData } = await supabase.auth.getUser();
      const user = authData?.user ?? null;

      if (!active) return;

      if (user) {
        setUserId(user.id);
        setUserEmail(user.email ?? null);

        const [{ data: dbPortfolios }, { data: dbTrades }, { data: dbWorkspace }] = await Promise.all([
          supabase.from("portfolios").select("*").order("created_at", { ascending: false }),
          supabase.from("trades").select("*").order("created_at", { ascending: false }),
          supabase.from("user_workspace").select("*").eq("user_id", user.id).maybeSingle(),
        ]);

        if (!active) return;

        if (dbPortfolios) {
          setPortfolios(
            dbPortfolios.map((p) => ({
              id: p.id,
              name: p.name,
              balance: Number(p.balance),
              riskPct: Number(p.risk_pct),
            }))
          );
        }

        if (dbTrades) {
          setTrades(
            dbTrades.map((t) => ({
              id: t.id,
              portfolioId: t.portfolio_id,
              pair: t.pair,
              side: t.side as "BUY" | "SELL",
              pnl: Number(t.pnl),
              rMultiple: Number(t.r_multiple),
              dateKey: t.date_key,
              session: t.session as "London" | "New York" | "Asian",
              followedRules: Boolean(t.followed_rules),
              note: t.note ?? "",
            }))
          );
        }

        if (dbWorkspace) {
          if (dbWorkspace.theme === "light" || dbWorkspace.theme === "dark") {
            setThemeState(dbWorkspace.theme);
          }
          if (dbWorkspace.active_portfolio_id) {
            setActivePortfolioIdState(dbWorkspace.active_portfolio_id);
          } else if (dbPortfolios && dbPortfolios.length > 0) {
            setActivePortfolioIdState(dbPortfolios[0].id);
          }
          if (dbWorkspace.notes_text) setNotesTextState(dbWorkspace.notes_text);
          if (Array.isArray(dbWorkspace.completed_lessons)) {
            setCompletedLessons(dbWorkspace.completed_lessons);
          }
        } else if (dbPortfolios && dbPortfolios.length > 0) {
          setActivePortfolioIdState(dbPortfolios[0].id);
        }
      } else {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.theme) setThemeState(parsed.theme);
            if (parsed.portfolios) setPortfolios(parsed.portfolios);
            if (parsed.activePortfolioId !== undefined) setActivePortfolioIdState(parsed.activePortfolioId);
            if (parsed.trades) setTrades(parsed.trades);
            if (parsed.completedLessons) setCompletedLessons(parsed.completedLessons);
            if (parsed.notesText) setNotesTextState(parsed.notesText);
          }
        } catch {}
      }

      setHydrated(true);
    }

    init();
    return () => {
      active = false;
    };
  }, [supabase]);

  // Persist guest/demo state to localStorage
  useEffect(() => {
    if (!hydrated || userId) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ theme, portfolios, activePortfolioId, trades, completedLessons, notesText })
      );
    } catch {}
  }, [hydrated, userId, theme, portfolios, activePortfolioId, trades, completedLessons, notesText]);

  const syncWorkspace = async (patch: {
    theme?: ThemeMode;
    active_portfolio_id?: string | null;
    notes_text?: string;
    completed_lessons?: string[];
  }) => {
    if (!userId) return;
    await supabase.from("user_workspace").upsert({
      user_id: userId,
      theme: patch.theme ?? theme,
      active_portfolio_id:
        patch.active_portfolio_id !== undefined
          ? patch.active_portfolio_id
          : activePortfolioId === DEMO_PORTFOLIO.id
            ? null
            : activePortfolioId,
      notes_text: patch.notes_text ?? notesText,
      completed_lessons: patch.completed_lessons ?? completedLessons,
      updated_at: new Date().toISOString(),
    });
  };

  const setTheme = (t: ThemeMode) => {
    setThemeState(t);
    void syncWorkspace({ theme: t });
  };

  const setActivePortfolioId = (id: string | null) => {
    setActivePortfolioIdState(id);
    if (id !== DEMO_PORTFOLIO.id) {
      void syncWorkspace({ active_portfolio_id: id });
    }
  };

  const isDark = theme === "dark";

  const activePortfolio = useMemo(() => {
    if (!activePortfolioId) return null;
    if (activePortfolioId === DEMO_PORTFOLIO.id) return DEMO_PORTFOLIO;
    return portfolios.find((p) => p.id === activePortfolioId) ?? null;
  }, [activePortfolioId, portfolios]);

  const addPortfolio = async (name: string, balance: number, riskPct: number) => {
    if (userId) {
      const { data, error } = await supabase
        .from("portfolios")
        .insert({ user_id: userId, name, balance, risk_pct: riskPct })
        .select()
        .single();

      if (!error && data) {
        const created: Portfolio = {
          id: data.id,
          name: data.name,
          balance: Number(data.balance),
          riskPct: Number(data.risk_pct),
        };
        setPortfolios((prev) => [created, ...prev]);
        setActivePortfolioIdState(created.id);
        await syncWorkspace({ active_portfolio_id: created.id });
        return;
      }
    }

    const created: Portfolio = { id: `p-${Date.now()}`, name, balance, riskPct };
    setPortfolios((prev) => [created, ...prev]);
    setActivePortfolioIdState(created.id);
  };

  const useDemoMode = () => {
    setActivePortfolioIdState(DEMO_PORTFOLIO.id);
    if (trades.length === 0) setTrades(SAMPLE_TRADES);
  };

  const addTrade = async (trade: Omit<TradeEntry, "id">) => {
    if (userId && activePortfolioId && activePortfolioId !== DEMO_PORTFOLIO.id) {
      const { data, error } = await supabase
        .from("trades")
        .insert({
          user_id: userId,
          portfolio_id: activePortfolioId,
          pair: trade.pair,
          side: trade.side,
          pnl: trade.pnl,
          r_multiple: trade.rMultiple,
          date_key: trade.dateKey,
          session: trade.session,
          followed_rules: trade.followedRules,
          note: trade.note,
        })
        .select()
        .single();

      if (!error && data) {
        setTrades((prev) => [
          {
            id: data.id,
            portfolioId: data.portfolio_id,
            pair: data.pair,
            side: data.side as "BUY" | "SELL",
            pnl: Number(data.pnl),
            rMultiple: Number(data.r_multiple),
            dateKey: data.date_key,
            session: data.session as "London" | "New York" | "Asian",
            followedRules: Boolean(data.followed_rules),
            note: data.note ?? "",
          },
          ...prev,
        ]);
        return;
      }
    }

    setTrades((prev) => [{ ...trade, id: `t-${Date.now()}` }, ...prev]);
  };

  const toggleLesson = async (lesson: string) => {
    const next = completedLessons.includes(lesson)
      ? completedLessons.filter((l) => l !== lesson)
      : [...completedLessons, lesson];
    setCompletedLessons(next);
    await syncWorkspace({ completed_lessons: next });
  };

  const saveNoteForDate = async (dateKey: string, note: string) => {
    const updatedNotes = { ...dayNotes, [dateKey]: note };
    setDayNotes(updatedNotes);

    try {
      localStorage.setItem(
        `${STORAGE_KEY}_day_notes`,
        JSON.stringify(updatedNotes)
      );
    } catch (error) {
      console.error("Could not save daily note:", error);
      throw error;
    }
  };

  const setNotesText = (val: string) => {
    setNotesTextState(val);
    setNotesSavedAt("Unsaved edits");
  };

  const saveNotes = async () => {
    setNotesSavedAt("Saving...");
    await syncWorkspace({ notes_text: notesText });
    setNotesSavedAt("Saved just now");
  };

  const visibleTrades = useMemo(() => {
    if (!userId || !activePortfolioId || activePortfolioId === DEMO_PORTFOLIO.id) {
      return trades;
    }
    return trades.filter((t) => !t.portfolioId || t.portfolioId === activePortfolioId);
  }, [userId, activePortfolioId, trades]);

  const tradesByDate = useMemo(() => {
    return visibleTrades.reduce<TradesByDate>((groups, trade) => {
      if (!groups[trade.dateKey]) groups[trade.dateKey] = [];
      groups[trade.dateKey].push(trade);
      return groups;
    }, {});
  }, [visibleTrades]);


  const riskDollars = activePortfolio ? activePortfolio.balance * (activePortfolio.riskPct / 100) : 750;
  const dailyCapDollars = activePortfolio ? activePortfolio.balance * 0.02 : 2000;

  const stats = useMemo(() => {
    const netPnl = visibleTrades.reduce((sum, t) => sum + t.pnl, 0);
    const wins = visibleTrades.filter((t) => t.pnl > 0).length;
    const winRate = visibleTrades.length > 0 ? Math.round((wins / visibleTrades.length) * 100) : 0;
    const avgR =
      visibleTrades.length > 0
        ? (visibleTrades.reduce((sum, t) => sum + t.rMultiple, 0) / visibleTrades.length).toFixed(2)
        : "0.00";
    const ruleAdherence =
      visibleTrades.length > 0
        ? Math.round((visibleTrades.filter((t) => t.followedRules).length / visibleTrades.length) * 100)
        : 100;
    return { netPnl, wins, winRate, avgR, ruleAdherence };
  }, [visibleTrades]);

  return (
    <DashboardContext.Provider
      value={{
        userEmail,
        theme,
        setTheme,
        isDark,
        portfolios,
        activePortfolioId,
        activePortfolio,
        setActivePortfolioId,
        addPortfolio,
        useDemoMode,
        trades: visibleTrades,
        addTrade,
        riskDollars,
        dailyCapDollars,
        stats,
        completedLessons,
        toggleLesson,
        notesText,
        setNotesText,
        notesSavedAt,
        saveNotes,
        selectedDateKey,
        setSelectedDateKey,
        dayNotes,
        saveNoteForDate,
        tradesByDate,
        setCreateModalOpen,
        setLogModalOpen,
        setAiOpen,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used inside DashboardProvider");
  return ctx;
}

export function EarnRaveIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <img
      src="/earnrave-icon.png"
      alt="EarnRave"
      className={`${className} w-auto object-contain`}
      style={{ width: "auto" }}
    />
  );
}

export function EmptyPortfolioState() {
  const { isDark, setCreateModalOpen, useDemoMode } = useDashboard();

  return (
    <div className="mx-auto flex min-h-[62vh] max-w-lg flex-col items-center justify-center px-2 text-center">
      <div className="relative mb-6 flex items-center justify-center">
        <div className="pointer-events-none grid grid-cols-3 gap-2.5 opacity-25 blur-[2px]">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className={`h-11 w-14 rounded-xl border ${
                isDark ? "border-white/[0.12] bg-white/[0.04]" : "border-slate-300 bg-slate-200/70"
              }`}
            />
          ))}
        </div>

        <div
          className={`absolute flex h-16 w-16 items-center justify-center rounded-2xl border shadow-lg ${
            isDark
              ? "border-[#00D2B1]/35 bg-[#0D1312] shadow-[#00D2B1]/10"
              : "border-emerald-500/30 bg-white shadow-slate-200"
          }`}
        >
          <EarnRaveIcon className="h-8 w-8" />
        </div>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Create or select your portfolio
      </h1>
      <p className={`mt-2.5 max-w-md text-sm leading-6 ${isDark ? "text-neutral-400" : "text-slate-600"}`}>
        This unlocks your trade journal, performance stats, risk-sized signals, calendar, and playbook notes.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setCreateModalOpen(true)}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#00D2B1] px-5 text-sm font-medium text-[#04110E] transition hover:bg-[#4AE6CD]"
        >
          Create portfolio
        </button>
        <span className={`text-xs ${isDark ? "text-neutral-500" : "text-slate-500"}`}>or</span>
        <button
          type="button"
          onClick={useDemoMode}
          className={`inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium transition ${
            isDark
              ? "border-white/[0.14] bg-white/[0.03] text-neutral-200 hover:border-[#00D2B1]/40"
              : "border-slate-300 bg-white text-slate-700 hover:border-emerald-500/40"
          }`}
        >
          Use demo mode
        </button>
      </div>
    </div>
  );
}
