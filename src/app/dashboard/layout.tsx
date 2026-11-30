"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  FolderPlus,
  GraduationCap,
  Landmark,
  Plus,
  Radio,
  Send,
  Settings as SettingsIcon,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { DashboardAuthGuard } from "@/components/DashboardAuthGuard";
import {
  DEMO_PORTFOLIO,
  DashboardProvider,
  EarnRaveIcon,
  useDashboard,
} from "./DashboardContext";

const AI_PROMPTS = [
  {
    title: "Daily performance summary",
    desc: "Summarize recent wins and losses, win rate, and rule habits.",
    prompt: "Give me a concise summary of my recent trades, win rate, and rule compliance.",
  },
  {
    title: "Risk management review",
    desc: "Check trade size against my 2% personal daily stop.",
    prompt: "Review my current trade risk and position sizing.",
  },
  {
    title: "Trading strategy analysis",
    desc: "Compare performance across pairs and sessions.",
    prompt: "Analyze which pairs and sessions gave me the cleanest results.",
  },
  {
    title: "Mistake & habit check",
    desc: "Spot rule slips before requesting a payout.",
    prompt: "Check my logged trades for rule mistakes.",
  },
];

type NavItem = {
  href: string;
  matchPrefixes: string[];
  label: string;
  badge?: string;
  icon: typeof BookOpen;
};

function DashboardShell({
  children,
  createModalOpen,
  setCreateModalOpen,
  logModalOpen,
  setLogModalOpen,
  aiOpen,
  setAiOpen,
}: {
  children: React.ReactNode;
  createModalOpen: boolean;
  setCreateModalOpen: (v: boolean) => void;
  logModalOpen: boolean;
  setLogModalOpen: (v: boolean) => void;
  aiOpen: boolean;
  setAiOpen: (v: boolean) => void;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);

  const {
    isDark,
    portfolios,
    activePortfolio,
    activePortfolioId,
    setActivePortfolioId,
    addPortfolio,
    useDemoMode,
    trades,
    addTrade,
    riskDollars,
    dailyCapDollars,
    stats,
    selectedDateKey,
  } = useDashboard();

  const [menuOpen, setMenuOpen] = useState(false);
  const [showTip, setShowTip] = useState(true);

  const [pName, setPName] = useState("$100k Challenge");
  const [pBalance, setPBalance] = useState(100000);
  const [pRisk, setPRisk] = useState(0.75);

  const [tPair, setTPair] = useState("EUR/USD");
  const [tSide, setTSide] = useState<"BUY" | "SELL">("BUY");
  const [tOutcome, setTOutcome] = useState<"WIN" | "LOSS">("WIN");
  const [tSession, setTSession] = useState<"London" | "New York" | "Asian">("London");
  const [tRules, setTRules] = useState(true);
  const [tNote, setTNote] = useState("");

  const [aiInput, setAiInput] = useState("");
  const [aiReply, setAiReply] = useState<string | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const navItems: NavItem[] = [
    { href: "/dashboard/journal", matchPrefixes: ["/dashboard", "/dashboard/journal"], label: "Journal", icon: BookOpen },
    { href: "/dashboard/stats", matchPrefixes: ["/dashboard/stats"], label: "Stats", badge: "Beta", icon: BarChart3 },
    { href: "/dashboard/signals", matchPrefixes: ["/dashboard/signals"], label: "Signals", badge: "Preview", icon: Radio },
    { href: "/dashboard/learn", matchPrefixes: ["/dashboard/learn", "/dashboard/education"], label: "Learn", badge: "Beta", icon: GraduationCap },
    { href: "/dashboard/tools", matchPrefixes: ["/dashboard/tools", "/dashboard/calendar", "/dashboard/notes"], label: "Tools", badge: "Beta", icon: Wrench },
    { href: "/dashboard/funding", matchPrefixes: ["/dashboard/funding"], label: "Funding", badge: "Preview", icon: Landmark },
    { href: "/dashboard/settings", matchPrefixes: ["/dashboard/settings"], label: "Settings", badge: "Beta", icon: SettingsIcon },
  ];

  const dockSpring = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.8 };

  const surfaceBg = isDark ? "bg-[#080A0A] text-white" : "bg-[#F8FAFC] text-slate-900";
  const floatingHeaderBg = isDark
    ? "border-white/[0.08] bg-[#0C0F0F]/80 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
    : "border-slate-200/90 bg-white/85 shadow-[0_10px_30px_rgba(15,23,42,0.06)]";
  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.06] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const dockBg = isDark ? "border-white/[0.1] bg-[#0E1212]/95" : "border-slate-200 bg-white/95 shadow-lg";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) return;
    addPortfolio(pName.trim(), Number(pBalance) || 100000, Number(pRisk) || 0.75);
    setCreateModalOpen(false);
  };

  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    const rMultiple = tOutcome === "WIN" ? 2.5 : -1.0;
    addTrade({
      pair: tPair,
      side: tSide,
      pnl: Math.round(riskDollars * rMultiple),
      rMultiple,
      dateKey: selectedDateKey || "2026-11-30",
      session: tSession,
      followedRules: tRules,
      note:
        tNote.trim() ||
        (tOutcome === "WIN"
          ? "Executed cleanly according to plan."
          : "Stopped out within risk limit."),
    });
    setTNote("");
    setLogModalOpen(false);
  };

  const runAi = (prompt?: string) => {
    const q = (prompt ?? aiInput).trim();
    if (!q) return;
    setAiReply(
      `[Beta AI-Analytics] Across ${trades.length} trades (${stats.winRate}% win rate, ${stats.avgR}R avg, ${stats.ruleAdherence}% rule compliance) at ${activePortfolio?.riskPct ?? 0.75}% risk ($${riskDollars.toLocaleString()}/trade), your 2% daily cap ($${dailyCapDollars.toLocaleString()}) keeps drawdowns controlled.`
    );
    if (!prompt) setAiInput("");
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${surfaceBg}`}>
      <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <header
          className={`mx-auto flex h-13 max-w-7xl items-center justify-between gap-2 rounded-2xl border px-3 backdrop-blur-xl transition-colors duration-300 sm:h-14 sm:px-4 ${floatingHeaderBg}`}
        >
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              aria-label="EarnRave Home"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${
                isDark
                  ? "border-white/[0.08] bg-white/[0.03] hover:border-[#00D2B1]/40"
                  : "border-slate-200/80 bg-slate-50 hover:border-emerald-500/40"
              }`}
            >
              <EarnRaveIcon className="h-5 w-5" />
            </Link>

            <span className={`hidden h-4 w-px sm:inline-block ${isDark ? "bg-white/[0.08]" : "bg-slate-200"}`} />

            <div ref={menuRef} className="relative min-w-0">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className={`group inline-flex h-9 max-w-[168px] items-center gap-2 rounded-xl border px-2.5 text-xs font-medium transition sm:max-w-[240px] sm:px-3 ${
                  isDark
                    ? "border-white/[0.08] bg-white/[0.03] text-white hover:border-[#00D2B1]/40 hover:bg-white/[0.05]"
                    : "border-slate-200/90 bg-slate-50/80 text-slate-800 hover:border-emerald-500/40"
                }`}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00D2B1] opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00D2B1]" />
                </span>
                <span className="truncate">
                  {activePortfolio ? activePortfolio.name : "Select portfolio"}
                </span>
                {activePortfolio && (
                  <span className={`hidden font-mono text-[11px] md:inline ${subtleText}`}>
                    ${(activePortfolio.balance / 1000).toFixed(0)}k
                  </span>
                )}
                <ChevronDown
                  size={13}
                  className={`shrink-0 transition-transform duration-200 ${menuOpen ? "rotate-180" : ""} ${subtleText}`}
                />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute left-0 mt-2 w-64 origin-top-left rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl ${
                      isDark ? "border-white/[0.1] bg-[#0D1110]/95" : "border-slate-200 bg-white/95"
                    }`}
                  >
                    <div className={`px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider ${subtleText}`}>
                      Portfolios
                    </div>

                    <div className="space-y-0.5">
                      {portfolios.map((p) => {
                        const selected = activePortfolioId === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setActivePortfolioId(p.id);
                              setMenuOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                              selected
                                ? "bg-[#00D2B1]/15 text-[#00D2B1]"
                                : isDark
                                  ? "text-neutral-300 hover:bg-white/[0.05]"
                                  : "text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate font-medium">
                              {selected ? <Check size={13} className="shrink-0" /> : <span className="w-[13px]" />}
                              <span className="truncate">{p.name}</span>
                            </span>
                            <span className="font-mono text-[11px] opacity-75">
                              ${(p.balance / 1000).toFixed(0)}k
                            </span>
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => {
                          useDemoMode();
                          setMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                          activePortfolioId === DEMO_PORTFOLIO.id
                            ? "bg-[#00D2B1]/15 text-[#00D2B1]"
                            : isDark
                              ? "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                              : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <span className="flex items-center gap-2 font-medium">
                          {activePortfolioId === DEMO_PORTFOLIO.id ? (
                            <Check size={13} className="shrink-0" />
                          ) : (
                            <span className="w-[13px]" />
                          )}
                          Demo Journal
                        </span>
                        <span className="rounded-md bg-[#00D2B1]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#00D2B1]">
                          DEMO
                        </span>
                      </button>
                    </div>

                    <div className={`my-1.5 border-t ${isDark ? "border-white/[0.07]" : "border-slate-100"}`} />

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setCreateModalOpen(true);
                      }}
                      className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#00D2B1] transition ${
                        isDark ? "hover:bg-[#00D2B1]/10" : "hover:bg-emerald-50"
                      }`}
                    >
                      <FolderPlus size={14} />
                      New portfolio
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setAiReply(null);
                setAiOpen(true);
              }}
              className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 text-xs font-medium transition ${
                isDark
                  ? "border-white/[0.09] bg-white/[0.03] text-neutral-200 hover:border-[#00D2B1]/45 hover:text-[#00D2B1]"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-500/40 hover:text-emerald-700"
              }`}
            >
              <Sparkles size={13} className="text-[#00D2B1]" />
              <span>AI</span>
              <span className="hidden md:inline">-Analytics</span>
              <span className="hidden rounded bg-[#00D2B1]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#00D2B1] lg:inline">
                BETA
              </span>
            </button>

            {activePortfolio ? (
              <button
                type="button"
                onClick={() => setLogModalOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#00D2B1] px-3 text-xs font-semibold text-[#04110E] shadow-[0_0_20px_rgba(0,210,177,0.22)] transition hover:bg-[#4AE6CD] sm:px-3.5"
              >
                <Plus size={14} strokeWidth={2.5} />
                <span>Log</span>
                <span className="hidden sm:inline">trade</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCreateModalOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#00D2B1] px-3 text-xs font-semibold text-[#04110E] shadow-[0_0_20px_rgba(0,210,177,0.22)] transition hover:bg-[#4AE6CD] sm:px-3.5"
              >
                <Plus size={14} strokeWidth={2.5} />
                <span>Portfolio</span>
              </button>
            )}
          </div>
        </header>
      </div>

      <main className="mx-auto max-w-7xl px-4 pb-36 pt-5 sm:px-6 sm:pt-7">
        <motion.div
          key={pathname}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {children}
        </motion.div>
      </main>

      <div className="fixed inset-x-0 bottom-4 z-40 flex flex-col items-center gap-2 px-3">
        {showTip && (
          <div className={`inline-flex max-w-full items-center gap-2.5 rounded-full border px-3.5 py-1 text-[11px] backdrop-blur-xl ${dockBg}`}>
            <ShieldCheck size={13} className="shrink-0 text-[#00D2B1]" />
            <span className={`truncate ${mutedText}`}>
              Early build: <strong className="text-[#00D2B1]">Learn</strong> is active in Beta while Tools, Signals & Funding expand.
            </span>
            <button type="button" onClick={() => setShowTip(false)} aria-label="Dismiss tip" className={subtleText}>
              <X size={12} />
            </button>
          </div>
        )}

        <nav
          aria-label="Workspace dock"
          className={`inline-flex items-center gap-1 rounded-2xl border p-1.5 backdrop-blur-xl sm:gap-1.5 ${dockBg}`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.matchPrefixes.some((prefix) =>
              prefix === "/dashboard" ? pathname === "/dashboard" : pathname?.startsWith(prefix)
            );
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.badge ? `${item.label} (${item.badge})` : item.label}
                aria-label={item.badge ? `${item.label} ${item.badge}` : item.label}
                className={`relative flex h-10 items-center justify-center rounded-xl text-xs font-medium transition-colors duration-200 ${
                  active
                    ? "gap-2 px-3.5 text-[#04110E]"
                    : isDark
                      ? "w-10 text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                      : "w-10 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="earnraveDockPill"
                    transition={dockSpring}
                    className="absolute inset-0 rounded-xl bg-[#00D2B1] shadow-[0_0_20px_rgba(0,210,177,0.35)]"
                  />
                )}
                <Icon size={17} className="relative z-10 shrink-0" />
                {active && (
                  <motion.span
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="rounded-md bg-[#04110E]/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#04110E]">
                        {item.badge}
                      </span>
                    )}
                  </motion.span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className={`w-full max-w-md rounded-3xl border p-6 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Create a portfolio</h2>
              <button type="button" onClick={() => setCreateModalOpen(false)} className={subtleText}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-5 space-y-4">
              <div>
                <label className={`text-xs ${mutedText}`}>Portfolio Name</label>
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs ${mutedText}`}>Balance ($)</label>
                  <input
                    type="number"
                    min={1000}
                    step={1000}
                    required
                    value={pBalance}
                    onChange={(e) => setPBalance(Number(e.target.value))}
                    className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
                  />
                </div>
                <div>
                  <label className={`text-xs ${mutedText}`}>Risk / Trade (%)</label>
                  <input
                    type="number"
                    min={0.1}
                    max={5}
                    step={0.05}
                    required
                    value={pRisk}
                    onChange={(e) => setPRisk(Number(e.target.value))}
                    className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-sm outline-none focus:border-[#00D2B1] ${subCardBg}`}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#00D2B1] text-sm font-medium text-[#04110E] transition hover:bg-[#4AE6CD]"
              >
                Save portfolio
              </button>
            </form>
          </div>
        </div>
      )}

      {logModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className={`w-full max-w-md rounded-3xl border p-6 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Log a trade</h2>
              <button type="button" onClick={() => setLogModalOpen(false)} className={subtleText}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleLog} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs ${mutedText}`}>Pair</label>
                  <select
                    value={tPair}
                    onChange={(e) => setTPair(e.target.value)}
                    className={`mt-1.5 h-10 w-full rounded-xl border px-3 font-mono text-xs outline-none ${subCardBg}`}
                  >
                    <option value="EUR/USD">EUR/USD</option>
                    <option value="XAU/USD">XAU/USD</option>
                    <option value="GBP/JPY">GBP/JPY</option>
                    <option value="BTC/USD">BTC/USD</option>
                  </select>
                </div>
                <div>
                  <label className={`text-xs ${mutedText}`}>Session</label>
                  <select
                    value={tSession}
                    onChange={(e) => setTSession(e.target.value as "London" | "New York" | "Asian")}
                    className={`mt-1.5 h-10 w-full rounded-xl border px-3 text-xs outline-none ${subCardBg}`}
                  >
                    <option value="London">London</option>
                    <option value="New York">New York</option>
                    <option value="Asian">Asian</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs ${mutedText}`}>Side</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(["BUY", "SELL"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTSide(s)}
                        className={`h-10 rounded-xl border text-xs font-medium ${
                          tSide === s ? "border-[#00D2B1] bg-[#00D2B1]/15 text-[#00D2B1]" : `${subCardBg} ${mutedText}`
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={`text-xs ${mutedText}`}>Outcome</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(["WIN", "LOSS"] as const).map((o) => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => setTOutcome(o)}
                        className={`h-10 rounded-xl border text-xs font-medium ${
                          tOutcome === o
                            ? o === "WIN"
                              ? "border-[#00D2B1] bg-[#00D2B1]/15 text-[#00D2B1]"
                              : "border-amber-400 bg-amber-400/15 text-amber-400"
                            : `${subCardBg} ${mutedText}`
                        }`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <label className="flex items-center gap-2.5 text-xs">
                <input
                  type="checkbox"
                  checked={tRules}
                  onChange={(e) => setTRules(e.target.checked)}
                  className="h-4 w-4 accent-[#00D2B1]"
                />
                <span>Followed risk & entry rules on this trade</span>
              </label>
              <div>
                <label className={`text-xs ${mutedText}`}>Note</label>
                <input
                  type="text"
                  value={tNote}
                  onChange={(e) => setTNote(e.target.value)}
                  placeholder="What happened on this setup?"
                  className={`mt-1.5 h-10 w-full rounded-xl border px-3 text-xs outline-none ${subCardBg}`}
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#00D2B1] text-sm font-medium text-[#04110E] transition hover:bg-[#4AE6CD]"
              >
                Add trade ({tOutcome === "WIN" ? "+2.5R" : "-1.0R"})
              </button>
            </form>
          </div>
        </div>
      )}

      {aiOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <div className={`relative flex max-h-[88vh] w-full max-w-3xl flex-col justify-between overflow-y-auto rounded-3xl border p-5 sm:p-8 ${cardBg}`}>
            <div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#00D2B1]/10 px-3 py-1 text-xs font-medium text-[#00D2B1]">
                  <Activity size={13} />
                  EarnRave AI-Analytics · Beta
                </div>
                <button type="button" onClick={() => setAiOpen(false)} className={subtleText}>
                  <X size={18} />
                </button>
              </div>
              <div className="mt-5 text-center">
                <h2 className="text-xl font-semibold sm:text-2xl">What would you like to analyze?</h2>
                <p className={`mt-1 text-xs ${mutedText}`}>
                  Grounded in your recorded journal sample; always verify live trade risk independently.
                </p>
              </div>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {AI_PROMPTS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => runAi(item.prompt)}
                    className={`rounded-2xl border p-3.5 text-left transition hover:border-[#00D2B1]/50 ${subCardBg}`}
                  >
                    <p className="text-xs font-semibold">{item.title}</p>
                    <p className={`mt-1 text-[11px] leading-5 ${mutedText}`}>{item.desc}</p>
                  </button>
                ))}
              </div>
              {aiReply && (
                <div className="mt-4 rounded-2xl border border-[#00D2B1]/30 bg-[#00D2B1]/[0.06] p-4 text-xs leading-6 sm:text-sm">
                  {aiReply}
                </div>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAi();
              }}
              className={`mt-5 flex items-center gap-2 rounded-2xl border p-1.5 ${subCardBg}`}
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask EarnRave AI-Analytics..."
                className="h-10 flex-1 bg-transparent px-3 text-sm outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#00D2B1] px-4 text-xs font-medium text-[#04110E]"
              >
                <Send size={14} />
                Ask
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <DashboardAuthGuard>
      <DashboardProvider
        setCreateModalOpen={setCreateModalOpen}
        setLogModalOpen={setLogModalOpen}
        setAiOpen={setAiOpen}
      >
        <DashboardShell
          createModalOpen={createModalOpen}
          setCreateModalOpen={setCreateModalOpen}
          logModalOpen={logModalOpen}
          setLogModalOpen={setLogModalOpen}
          aiOpen={aiOpen}
          setAiOpen={setAiOpen}
        >
          {children}
        </DashboardShell>
      </DashboardProvider>
    </DashboardAuthGuard>
  );
}
