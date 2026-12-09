"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLogout } from "../actions";
import {
  Activity,
  BarChart3,
  BookOpen,
  ChevronRight,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LifeBuoy,
  LockKeyhole,
  Menu,
  Radio,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  Wrench,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  available?: boolean;
};

type NavigationGroup = {
  label: string;
  items: NavigationItem[];
};

const navigation: NavigationGroup[] = [
  {
    label: "WORKSPACE",
    items: [
      { label: "Overview", href: "/admin", icon: LayoutDashboard, available: true },
      { label: "Users", href: "/admin/users", icon: Users, available: true },
      { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "TRADING",
    items: [
      { label: "Journal", href: "/admin/journal", icon: BookOpen },
      { label: "Signals", href: "/admin/signals", icon: Radio, available: true },
    ],
  },
  {
    label: "PRODUCTS",
    items: [
      { label: "Learning", href: "/admin/learning", icon: GraduationCap },
      { label: "Tools", href: "/admin/tools", icon: Wrench },
      { label: "Funding", href: "/admin/funding", icon: Wallet },
    ],
  },
  {
    label: "BUSINESS",
    items: [
      { label: "Billing", href: "/admin/billing", icon: CreditCard },
      { label: "Support", href: "/admin/support", icon: LifeBuoy },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { label: "Audit & Security", href: "/admin/audit", icon: ShieldCheck },
      { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

function Sidebar({
  email,
  canReadSignals,
  isSuperAdmin,
  onNavigate,
}: {
  email: string;
  canReadSignals: boolean;
  isSuperAdmin: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  const visibleNavigation = navigation
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          (item.href !== "/admin/signals" || canReadSignals) &&
          (item.href !== "/admin/users" || isSuperAdmin)
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="flex h-full flex-col bg-[#0C0F0F]">
      <div className="flex h-[76px] items-center justify-between border-b border-white/[0.07] px-6">
        <Link
          href="/admin"
          onClick={onNavigate}
          className="flex items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D2B1]/10">
            <Activity size={21} className="text-[#00D2B1]" />
          </div>
          <div>
            <p className="text-[15px] font-bold tracking-wide text-white">
              EARNRAVE
            </p>
            <p className="text-[9px] font-semibold tracking-[0.2em] text-[#00D2B1]">
              ADMINISTRATION
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
        {visibleNavigation.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] text-neutral-600">
              {group.label}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                if (!item.available) {
                  return (
                    <div
                      key={item.href}
                      title="This module has not been implemented yet."
                      className="flex cursor-not-allowed items-center justify-between rounded-lg px-3 py-2.5 text-neutral-600"
                    >
                      <span className="flex items-center gap-3 text-[13px]">
                        <Icon size={17} />
                        {item.label}
                      </span>
                      <span className="rounded-md border border-white/[0.07] px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-neutral-600">
                        Planned
                      </span>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center justify-between rounded-lg px-3 py-2.5 transition ${
                      active
                        ? "border border-[#00D2B1]/15 bg-[#00D2B1]/10 text-[#00D2B1]"
                        : "text-neutral-400 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-[13px] font-medium">
                      <Icon size={17} />
                      {item.label}
                    </span>
                    {active && <ChevronRight size={14} />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.07] p-4">
        <div className="mb-3 flex items-center gap-3 rounded-lg bg-white/[0.03] p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00D2B1]/10">
            <ShieldCheck size={17} className="text-[#00D2B1]" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-white">Administrator</p>
            <p className="truncate text-[10px] text-neutral-500">{email}</p>
          </div>
        </div>

        <form action={adminLogout}>
          <button
            type="submit"
            className="w-full rounded-lg px-3 py-2 text-left text-xs text-neutral-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminShell({
  children,
  email,
  canReadSignals,
  isSuperAdmin,
}: {
  children: React.ReactNode;
  email: string;
  canReadSignals: boolean;
  isSuperAdmin: boolean;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const currentPage =
    navigation
      .flatMap((group) => group.items)
      .filter(
        (item) =>
          (item.href !== "/admin/signals" || canReadSignals) &&
          (item.href !== "/admin/users" || isSuperAdmin)
      )
      .filter(
        (item) =>
          item.available &&
          (item.href === "/admin"
            ? pathname === "/admin"
            : pathname === item.href ||
              pathname.startsWith(`${item.href}/`))
      )
      .sort((a, b) => b.href.length - a.href.length)[0]?.label ?? "Admin";

  return (
    <div className="min-h-screen bg-[#080A0A] text-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] border-r border-white/[0.07] lg:block">
        <Sidebar email={email} canReadSignals={canReadSignals} isSuperAdmin={isSuperAdmin} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/70"
          />
          <aside className="relative h-full w-[280px] max-w-[85vw] border-r border-white/10 shadow-2xl">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-5 z-10 rounded-lg p-2 text-neutral-400 hover:bg-white/10"
            >
              <X size={19} />
            </button>
            <Sidebar email={email} canReadSignals={canReadSignals} isSuperAdmin={isSuperAdmin} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[250px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-white/[0.07] bg-[#080A0A]/95 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-neutral-300 hover:bg-white/[0.06] lg:hidden"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-sm font-semibold text-white">{currentPage}</p>
              <p className="hidden text-[11px] text-neutral-500 sm:block">
                EARNRAVE administration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0C0F0F] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#00D2B1]" />
            <span className="text-[11px] font-medium text-neutral-300">
              Live platform
            </span>
          </div>
        </header>

        <main className="min-h-[calc(100vh-68px)]">{children}</main>
      </div>
    </div>
  );
}
