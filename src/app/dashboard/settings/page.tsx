"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  HelpCircle,
  LifeBuoy,
  LogOut,
  Moon,
  Sun,
  Mail,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useDashboard } from "../DashboardContext";

export default function SettingsPage() {
  const router = useRouter();
  const supabase = createClient();
  const { isDark, setTheme, userEmail } = useDashboard();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [loadingPreference, setLoadingPreference] = useState(true);
  const [savingPreference, setSavingPreference] = useState(false);
  const [preferenceError, setPreferenceError] = useState("");

  const cardBg = isDark
    ? "border-white/[0.08] bg-[#0C0F0F]"
    : "border-slate-200 bg-white shadow-xs";

  const subCardBg = isDark
    ? "border-white/[0.06] bg-[#090C0B]"
    : "border-slate-200/80 bg-slate-50";

  const mutedText = isDark ? "text-neutral-400" : "text-slate-600";

  useEffect(() => {
    let mounted = true;

    async function loadPreference() {
      setLoadingPreference(true);
      setPreferenceError("");

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        if (mounted) {
          setPreferenceError("Unable to identify your account.");
          setLoadingPreference(false);
        }
        return;
      }

      const { error: insertError } = await supabase
        .from("user_notification_preferences")
        .upsert(
          {
            user_id: user.id,
            signal_email_enabled: true,
          },
          {
            onConflict: "user_id",
            ignoreDuplicates: true,
          }
        );

      if (insertError) {
        if (mounted) {
          setPreferenceError("Unable to load your email preference.");
          setLoadingPreference(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from("user_notification_preferences")
        .select("signal_email_enabled")
        .eq("user_id", user.id)
        .single();

      if (!mounted) return;

      if (error) {
        setPreferenceError("Unable to load your email preference.");
      } else {
        setEmailAlerts(data.signal_email_enabled);
      }

      setLoadingPreference(false);
    }

    loadPreference();

    return () => {
      mounted = false;
    };
  }, [supabase]);

  const handleEmailAlertsChange = async () => {
    if (savingPreference || loadingPreference) return;

    setSavingPreference(true);
    setPreferenceError("");

    const nextValue = !emailAlerts;

    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData.user) {
      setPreferenceError("Unable to verify your account.");
      setSavingPreference(false);
      return;
    }

    const { error } = await supabase
      .from("user_notification_preferences")
      .update({ signal_email_enabled: nextValue })
      .eq("user_id", authData.user.id);

    if (error) {
      setPreferenceError("Could not save your preference. Please try again.");
    } else {
      setEmailAlerts(nextValue);
    }

    setSavingPreference(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">
          SETTINGS · PREFERENCES & ACCOUNT
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Workspace Settings
        </h1>
      </div>

      {/* APPEARANCE */}
      <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-medium">Appearance Theme</h2>
            <p className={`mt-1 text-xs ${mutedText}`}>
              Switch between dark mode and light mode.
            </p>
          </div>

          <div className={`grid grid-cols-2 rounded-xl border p-1 ${subCardBg}`}>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                isDark
                  ? "bg-[#00D2B1]/15 text-[#00D2B1]"
                  : "text-slate-600"
              }`}
            >
              <Moon size={13} /> Dark
            </button>

            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                !isDark
                  ? "bg-emerald-500/15 text-emerald-700"
                  : "text-neutral-400"
              }`}
            >
              <Sun size={13} /> Light
            </button>
          </div>
        </div>
      </div>

      {/* SIGNAL EMAIL ALERTS */}
      <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00D2B1]/15 text-[#00D2B1]">
              <Mail size={18} />
            </div>

            <div>
              <h2 className="text-base font-medium">Signal Email Alerts</h2>
              <p className={`mt-1 text-xs leading-6 ${mutedText}`}>
                Receive emails when new trading signals are published, updated,
                cancelled, invalidated, or closed.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={emailAlerts}
            aria-label="Signal email alerts"
            disabled={loadingPreference || savingPreference}
            onClick={handleEmailAlertsChange}
            className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed disabled:opacity-50 ${
              emailAlerts ? "bg-[#00D2B1]" : "bg-neutral-600"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                emailAlerts ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="mt-4 border-t border-white/[0.06] pt-3">
          <p className={`text-xs ${mutedText}`}>
            {loadingPreference
              ? "Loading your preference..."
              : savingPreference
                ? "Saving your preference..."
                : emailAlerts
                  ? "Email alerts are enabled."
                  : "Email alerts are disabled."}
          </p>

          {preferenceError && (
            <p className="mt-2 text-xs text-red-400" role="alert">
              {preferenceError}
            </p>
          )}
        </div>
      </div>

      {/* SUPPORT */}
      <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00D2B1]/15 text-[#00D2B1]">
            <LifeBuoy size={18} />
          </div>

          <div>
            <h2 className="text-base font-medium">Support & Help</h2>
            <p className={`mt-1 text-xs leading-6 ${mutedText}`}>
              Need help with your funding account, risk caps, or lessons?
              Reach out anytime.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="mailto:hello@earnrave.com?subject=EarnRave%20Support"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#00D2B1] px-4 text-xs font-medium text-[#04110E]"
              >
                Contact Support <ArrowUpRight size={14} />
              </a>

              <Link
                href="/dashboard/education"
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-4 text-xs font-medium ${subCardBg}`}
              >
                <HelpCircle size={14} /> Beginner Class
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SESSION */}
      <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-medium">Session</h2>
            <p className={`mt-1 text-xs ${mutedText}`}>
              {userEmail
                ? `Signed in as ${userEmail}`
                : "Viewing in guest / demo mode"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 text-xs font-medium text-amber-400 transition hover:bg-amber-400/20"
          >
            <LogOut size={14} /> Log out
          </button>
        </div>
      </div>
    </div>
  );
}
