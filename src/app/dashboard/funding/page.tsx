"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Landmark, ShieldCheck } from "lucide-react";
import { useDashboard } from "../DashboardContext";

type PropFirmItem = {
  id: string;
  name: string;
  tag: string;
  profitSplit: string;
  dailyDrawdown: string;
  maxDrawdown: string;
  promoCode: string;
  referralUrl: string;
  lastVerified: string;
  notes: string;
};

const SAMPLE_FIRMS: PropFirmItem[] = [
  {
    id: "firm-1",
    name: "Sample 2-Step Evaluation Partner",
    tag: "2-Step Challenge",
    profitSplit: "Up to 80%–90%",
    dailyDrawdown: "5% Daily",
    maxDrawdown: "10% Max",
    promoCode: "EARNRAVE",
    referralUrl: "https://earnrave.com?ref=earnrave",
    lastVerified: "Nov 2026 · Preview Data",
    notes: "Verify live challenge rules, news restrictions, and payout terms directly before purchase.",
  },
  {
    id: "firm-2",
    name: "Sample 1-Step / Fast Track Partner",
    tag: "1-Step Option",
    profitSplit: "Up to 80%",
    dailyDrawdown: "4% Daily",
    maxDrawdown: "6% Trailing/Static",
    promoCode: "EARNRAVE10",
    referralUrl: "https://earnrave.com?ref=earnrave10",
    lastVerified: "Nov 2026 · Preview Data",
    notes: "Compare drawdown calculation (balance vs. equity) against your personal risk rules.",
  },
];

export default function FundingPage() {
  const { isDark, activePortfolio, dailyCapDollars } = useDashboard();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const cardBg = isDark ? "border-white/[0.08] bg-[#0C0F0F]" : "border-slate-200 bg-white shadow-xs";
  const subCardBg = isDark ? "border-white/[0.07] bg-[#090C0B]" : "border-slate-200/80 bg-slate-50";
  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";
  const subtleText = isDark ? "text-neutral-500" : "text-slate-500";

  const copyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-5 sm:p-7 ${cardBg}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00D2B1]/10 px-3 py-1 text-xs font-medium text-[#00D2B1]">
            <Landmark size={13} />
            EarnRave Funding Hub
          </span>
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            Preview · Partner Directory & Referral Tracking in Setup
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          Prop firm comparisons, rules & referral codes
        </h1>
        <p className={`mt-1.5 max-w-2xl text-sm leading-6 ${mutedText}`}>
          Compare evaluation rules side-by-side before buying a challenge. Affiliate disclosure:
          EarnRave may earn a commission at no extra cost to you when you use a partner link or code,
          and partner terms never dictate rule accuracy.
        </p>

        <div className={`mt-4 flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs ${subCardBg}`}>
          <ShieldCheck size={16} className="shrink-0 text-[#00D2B1]" />
          <span className={mutedText}>
            Your current personal 2% daily risk cap is{" "}
            <strong className="font-mono text-[#00D2B1]">${dailyCapDollars.toLocaleString()}</strong>
            {activePortfolio ? ` on ${activePortfolio.name}` : ""}. Keep personal daily risk below firm limits.
          </span>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {SAMPLE_FIRMS.map((firm) => (
          <article key={firm.id} className={`flex flex-col justify-between rounded-3xl border p-6 ${cardBg}`}>
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-md bg-[#00D2B1]/15 px-2 py-0.5 text-[10px] font-semibold text-[#00D2B1]">
                    {firm.tag}
                  </span>
                  <h2 className="mt-2 text-lg font-semibold">{firm.name}</h2>
                </div>
                <span className={`text-[11px] ${subtleText}`}>{firm.lastVerified}</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5 text-xs">
                <div className={`rounded-xl border p-3 ${subCardBg}`}>
                  <p className={`text-[10px] ${subtleText}`}>Profit Split</p>
                  <p className="mt-1 font-mono font-semibold text-[#00D2B1]">{firm.profitSplit}</p>
                </div>
                <div className={`rounded-xl border p-3 ${subCardBg}`}>
                  <p className={`text-[10px] ${subtleText}`}>Daily Limit</p>
                  <p className="mt-1 font-mono font-semibold">{firm.dailyDrawdown}</p>
                </div>
                <div className={`rounded-xl border p-3 ${subCardBg}`}>
                  <p className={`text-[10px] ${subtleText}`}>Max Loss</p>
                  <p className="mt-1 font-mono font-semibold">{firm.maxDrawdown}</p>
                </div>
              </div>

              <p className={`mt-4 text-xs leading-5 ${mutedText}`}>{firm.notes}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-4">
              <button
                type="button"
                onClick={() => void copyCode(firm.id, firm.promoCode)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition ${subCardBg} hover:border-[#00D2B1]/40`}
              >
                {copiedId === firm.id ? <Check size={14} className="text-[#00D2B1]" /> : <Copy size={14} />}
                <span className="font-mono">{firm.promoCode}</span>
                <span className={subtleText}>{copiedId === firm.id ? "Copied" : "Copy code"}</span>
              </button>

              <a
                href={firm.referralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#00D2B1] px-4 text-xs font-semibold text-[#04110E] transition hover:bg-[#4AE6CD]"
              >
                <span>Partner link</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
