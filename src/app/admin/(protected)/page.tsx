import Link from "next/link";
import { requireActiveAdmin } from "@/lib/supabase/require-admin";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CircleDashed,
  CreditCard,
  GraduationCap,
  LifeBuoy,
  Radio,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";

const modules = [
  {
    name: "User Management",
    description: "Manage accounts, access, roles and user activity.",
    href: "/admin/users",
    icon: Users,
    status: "planned",
    group: "Workspace",
  },
  {
    name: "Journal",
    description: "Monitor journal usage and data integrity.",
    href: "/admin/journal",
    icon: BookOpen,
    status: "planned",
    group: "Trading",
  },
  {
    name: "Signals",
    description: "Create, publish and monitor trading signals.",
    href: "/admin/signals",
    icon: Radio,
    status: "operational",
    group: "Trading",
  },
  {
    name: "Analytics",
    description: "Understand platform and trading performance.",
    href: "/admin/analytics",
    icon: BarChart3,
    status: "planned",
    group: "Workspace",
  },
  {
    name: "Learning",
    description: "Manage courses, lessons and student progress.",
    href: "/admin/learning",
    icon: GraduationCap,
    status: "planned",
    group: "Products",
  },
  {
    name: "Tools",
    description: "Configure trading tools and feature access.",
    href: "/admin/tools",
    icon: Wrench,
    status: "planned",
    group: "Products",
  },
  {
    name: "Funding",
    description: "Manage funding programmes and applications.",
    href: "/admin/funding",
    icon: Wallet,
    status: "planned",
    group: "Products",
  },
  {
    name: "Billing",
    description: "Manage subscriptions, plans and payments.",
    href: "/admin/billing",
    icon: CreditCard,
    status: "planned",
    group: "Business",
  },
  {
    name: "Support",
    description: "Manage user reports and support requests.",
    href: "/admin/support",
    icon: LifeBuoy,
    status: "planned",
    group: "Business",
  },
  {
    name: "Audit & Security",
    description: "Review administrator actions and security events.",
    href: "/admin/audit",
    icon: ShieldCheck,
    status: "partial",
    group: "System",
  },
  {
    name: "Settings",
    description: "Manage platform configuration and preferences.",
    href: "/admin/settings",
    icon: Activity,
    status: "planned",
    group: "System",
  },
] as const;

function formatNumber(value: number, decimals = 2) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function Status({ status }: { status: string }) {
  const styles = {
    operational: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    partial: "border-amber-500/20 bg-amber-500/10 text-amber-400",
    planned: "border-white/10 bg-white/[0.04] text-neutral-500",
  };

  const labels = {
    operational: "Operational",
    partial: "Partial",
    planned: "Planned",
  };

  const style = styles[status as keyof typeof styles] ?? styles.planned;
  const label = labels[status as keyof typeof labels] ?? "Planned";

  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-medium ${style}`}>
      {label}
    </span>
  );
}

function MetricCard({
  label,
  value,
  description,
  icon: Icon,
}: {
  label: string;
  value: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#0C0F0F] p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-neutral-400">{label}</p>
        <Icon size={18} className="text-[#00D2B1]" />
      </div>
      <p className="mt-5 text-2xl font-semibold tracking-tight text-white">
        {value}
      </p>
      <p className="mt-2 text-[11px] text-neutral-500">{description}</p>
    </div>
  );
}

export default async function AdminDashboard() {
  const { supabase, user } = await requireActiveAdmin();

  const { data: canReadSignalsData } = await supabase.rpc(
    "has_admin_permission",
    {
      p_product: "signals",
      p_access_level: "read",
    }
  );

  const canReadSignals = canReadSignalsData === true;

  const [
    { count: totalSignals, error: totalError },
    { count: activeSignals, error: activeError },
    { data: results, error: resultsError },
    { data: recentSignals, error: recentError },
  ] = canReadSignals
    ? await Promise.all([
        supabase
          .from("signals")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("signals")
          .select("*", { count: "exact", head: true })
          .in("status", ["published", "running"]),

        supabase
          .from("signal_results")
          .select("outcome, final_r")
          .order("closed_at", { ascending: true }),

        supabase
          .from("signals")
          .select("id, signal_code, pair, market, action, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
      ])
    : [
        { count: null, error: null },
        { count: null, error: null },
        { data: null, error: null },
        { data: null, error: null },
      ];

  const signalError = canReadSignals
    ? totalError || activeError || resultsError || recentError
    : null;
  const completedResults = results ?? [];

  const wins = completedResults.filter((item) => item.outcome === "win").length;
  const losses = completedResults.filter((item) => item.outcome === "loss").length;
  const breakevens = completedResults.filter((item) => item.outcome === "breakeven").length;
  const completedCount = completedResults.length;

  const winRate =
    completedCount > 0 ? (wins / completedCount) * 100 : null;

  const netR = completedResults.reduce(
    (total, item) => total + Number(item.final_r ?? 0),
    0
  );

  const visibleModules = modules.filter(
    (item) => item.name !== "Signals" || canReadSignals
  );

  const operationalCount = visibleModules.filter((item) => item.status === "operational").length;
  const partialCount = visibleModules.filter((item) => item.status === "partial").length;
  const plannedCount = visibleModules.filter((item) => item.status === "planned").length;

  return (
    <div className="mx-auto max-w-[1500px] space-y-8 px-5 py-8 sm:px-8 lg:px-10">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#00D2B1]">
            PLATFORM CONTROL CENTRE
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Overview
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Monitor EARNRAVE products, operations and platform development.
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0C0F0F] px-4 py-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-[#00D2B1]" />
            <span className="text-xs font-medium text-white">Administrator</span>
          </div>
          <p className="mt-1 max-w-[220px] truncate text-[11px] text-neutral-500">
            {user.email}
          </p>
        </div>
      </header>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white">Platform at a glance</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Metrics currently available from the database.
            </p>
          </div>
          <span className="text-[10px] text-neutral-600">Live database data</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total signals"
            value={signalError ? "—" : String(totalSignals ?? 0)}
            description="All signal records"
            icon={Radio}
          />
          <MetricCard
            label="Active signals"
            value={signalError ? "—" : String(activeSignals ?? 0)}
            description="Published and running"
            icon={Activity}
          />
          <MetricCard
            label="Completed signals"
            value={signalError ? "—" : String(completedCount)}
            description="Results recorded"
            icon={Target}
          />
          <MetricCard
            label="Signal win rate"
            value={
              signalError || winRate === null
                ? "—"
                : `${formatNumber(winRate, 1)}%`
            }
            description="Wins divided by completed results"
            icon={TrendingUp}
          />
        </div>

        <p className="mt-3 text-[11px] text-neutral-600">
          User count, revenue, subscriptions and product engagement are not yet connected to this overview.
        </p>

        {signalError && (
          <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-300">
            Some signal data could not be loaded. Check database permissions and try again.
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white">Product and system modules</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Your administration roadmap and current implementation status.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px]">
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-400">
              {operationalCount} operational
            </span>
            <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-amber-400">
              {partialCount} partial
            </span>
            <span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-neutral-400">
              {plannedCount} planned
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((item) => {
            const Icon = item.icon;
            const available = item.status === "operational";

            const content = (
              <div className={`flex h-full flex-col rounded-xl border border-white/[0.07] bg-[#0C0F0F] p-5 transition ${
                available ? "hover:border-[#00D2B1]/30 hover:bg-[#101515]" : ""
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00D2B1]/10">
                    <Icon size={19} className="text-[#00D2B1]" />
                  </div>
                  <Status status={item.status} />
                </div>
                <h3 className="mt-5 text-sm font-semibold text-white">
                  {item.name}
                </h3>
                <p className="mt-2 min-h-10 text-xs leading-5 text-neutral-500">
                  {item.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <span className="text-[10px] text-neutral-600">{item.group}</span>
                  <span className={`flex items-center gap-1 text-[11px] ${
                    available ? "text-[#00D2B1]" : "text-neutral-600"
                  }`}>
                    {available ? "Open module" : "Not available"}
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            );

            return available ? (
              <Link href={item.href} key={item.name} className="block">
                {content}
              </Link>
            ) : (
              <div key={item.name} aria-disabled="true">
                {content}
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0C0F0F]">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-5">
            <div>
              <h2 className="text-sm font-semibold text-white">Recent signals</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Latest records in the signal system.
              </p>
            </div>
            <Link
              href="/admin/signals"
              className="flex items-center gap-1 text-xs text-[#00D2B1] hover:underline"
            >
              View all <ArrowRight size={13} />
            </Link>
          </div>

          {recentSignals && recentSignals.length > 0 ? (
            <div className="divide-y divide-white/[0.05]">
              {recentSignals.map((signal) => (
                <div
                  key={signal.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{signal.pair}</p>
                    <p className="mt-1 text-[11px] text-neutral-500">
                      {signal.signal_code || signal.market} · {signal.action}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] capitalize text-neutral-400">
                    {signal.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-10 text-center text-xs text-neutral-500">
              No signals available.
            </div>
          )}
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0C0F0F] p-5">
          <h2 className="text-sm font-semibold text-white">Signal performance</h2>
          <p className="mt-1 text-xs text-neutral-500">
            Based on manually recorded signal outcomes.
          </p>

          <div className="mt-7 space-y-5">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-400">Wins</span>
              <span className="text-emerald-400">{signalError ? "—" : wins}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-400">Losses</span>
              <span className="text-red-400">{signalError ? "—" : losses}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-400">Breakeven</span>
              <span className="text-white">{signalError ? "—" : breakevens}</span>
            </div>
            <div className="border-t border-white/[0.06] pt-5">
              <div className="flex justify-between">
                <span className="text-sm text-neutral-400">Net performance</span>
                <span className={`text-lg font-semibold ${
                  netR > 0 ? "text-emerald-400" : netR < 0 ? "text-red-400" : "text-white"
                }`}>
                  {signalError ? "—" : `${netR > 0 ? "+" : ""}${formatNumber(netR)}R`}
                </span>
              </div>
            </div>
          </div>

          {completedCount === 0 && !signalError && (
            <p className="mt-5 text-[11px] text-neutral-600">
              Results will appear when signals are closed and outcomes recorded.
            </p>
          )}
        </div>
      </section>

      <section className="rounded-xl border border-white/[0.07] bg-[#0C0F0F] p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#00D2B1]/10">
            <ShieldCheck size={18} className="text-[#00D2B1]" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Administration roadmap</h2>
            <p className="mt-1 text-xs leading-5 text-neutral-500">
              This overview tracks the current state of the admin modules. Planned modules are visible for development planning but are not yet available for use.
            </p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <CheckCircle2 size={15} /> Operational
            </div>
            <p className="mt-2 text-xl font-semibold text-white">{operationalCount}</p>
            <p className="mt-1 text-[10px] text-neutral-600">Available modules</p>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs text-amber-400">
              <Activity size={15} /> Partial
            </div>
            <p className="mt-2 text-xl font-semibold text-white">{partialCount}</p>
            <p className="mt-1 text-[10px] text-neutral-600">Partly implemented modules</p>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <CircleDashed size={15} /> Planned
            </div>
            <p className="mt-2 text-xl font-semibold text-white">{plannedCount}</p>
            <p className="mt-1 text-[10px] text-neutral-600">Modules awaiting development</p>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5 text-[11px] text-neutral-600">
        <span>EARNRAVE Administration</span>
        <span>Platform control centre</span>
      </footer>
    </div>
  );
}
