"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  RotateCcw,
  ShieldCheck,
  User,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const SECTION_TRANSITION = {
  duration: 0.95,
  ease: [0.22, 1, 0.36, 1] as const,
};

function BorderTrace({ duration = 22 }: { duration?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit]">
      <motion.div
        className="absolute top-0 h-px w-36 -translate-x-full bg-gradient-to-r from-transparent via-[#00D2B1]/80 to-transparent shadow-[0_0_12px_rgba(0,210,177,0.45)]"
        initial={{ left: "0%" }}
        animate={{ left: "135%" }}
        transition={{ duration, repeat: Infinity, repeatDelay: 2.5, ease: "linear" }}
      />
    </div>
  );
}

export default function SignupPage() {
  const supabase = createClient();

  const [step, setStep] = useState<"form" | "verify">("form");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [resendSeconds, setResendSeconds] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendSeconds]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) return;
    setErrorMsg(null);
    setIsSubmitting(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
      },
    });

    setIsSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    // Supabase returns an empty identities array when this email is already registered.
    if (data.user && data.user.identities?.length === 0) {
      setErrorMsg("This email is already registered. Please log in.");
      return;
    }

    // If email confirmation is disabled, Supabase returns an active session immediately
    if (data.session) {
window.location.assign(
      process.env.NODE_ENV === "production"
        ? "https://app.earnrave.com/dashboard/"
        : "/dashboard/"
    );
      return;
    }

    // Otherwise prompt for the 6-digit verification code sent via Resend
    setStep("verify");
    setResendSeconds(30);
  };

  const handleVerifySignupOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim().length < 6) return;
    setErrorMsg(null);
    setIsSubmitting(true);

    const { error } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: otp.trim(),
      type: "signup",
    });

    setIsSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

window.location.assign(
      process.env.NODE_ENV === "production"
        ? "https://app.earnrave.com/dashboard/"
        : "/dashboard/"
    );
  };

  const handleResendCode = async () => {
    if (resendSeconds > 0 || isSubmitting) return;
    setErrorMsg(null);
    setIsSubmitting(true);

    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
    });

    setIsSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setResendSeconds(30);
  };

  return (
    <main className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,210,177,0.07),transparent_45%),#080A0A] px-5 py-8 text-white sm:px-8">
      <div className="pointer-events-none absolute left-1/2 top-16 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-[#00D2B1]/[0.04] blur-[130px]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-neutral-400 transition hover:text-white">
          <ArrowLeft size={14} />
          Back to EarnRave
        </Link>

        <Link href="/" className="inline-flex items-center justify-center">
          <img src="/earnrave-logo.svg" alt="EarnRave" className="h-7 w-auto object-contain" />
        </Link>

        <div className="w-[96px]" aria-hidden="true" />
      </header>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SECTION_TRANSITION}
        className="relative z-10 mx-auto my-12 w-full max-w-md"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0C0F0F] p-7 sm:p-9">
          <BorderTrace />

          <div>
            <p className="text-[11px] font-medium tracking-[.18em] text-[#00D2B1]">GET STARTED</p>
            <h1 className="mt-2.5 text-2xl font-medium tracking-tight text-white sm:text-3xl">
              {step === "form" ? "Create your account" : "Verify your email"}
            </h1>
            <p className="mt-1.5 text-xs text-neutral-400">
              {step === "form"
                ? "Start journaling trades, capping daily risk, and tracking funded evaluations."
                : `Enter the 6-digit code sent to ${email}.`}
            </p>
          </div>

          {errorMsg && (
            <div className="mt-4 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3.5 py-2.5 text-xs text-amber-300">
              {errorMsg}
            </div>
          )}

          {step === "form" ? (
            <form onSubmit={handleSignup} className="mt-6 space-y-4">
              

              <div>
                <label htmlFor="signupEmail" className="block text-[11px] font-medium tracking-[.12em] text-neutral-400">
                  EMAIL ADDRESS
                </label>
                <div className="relative mt-2">
                  <Mail size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    id="signupEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#090C0B] pl-10 pr-4 text-sm text-white placeholder-neutral-600 outline-none transition focus:border-[#00D2B1]/50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signupPassword" className="block text-[11px] font-medium tracking-[.12em] text-neutral-400">
                  PASSWORD
                </label>
                <div className="relative mt-2">
                  <Lock size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    id="signupPassword"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#090C0B] pl-10 pr-11 text-sm text-white placeholder-neutral-600 outline-none transition focus:border-[#00D2B1]/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 transition hover:text-neutral-300"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#00D2B1] text-sm font-medium text-[#04110E] transition hover:bg-[#4AE6CD] disabled:opacity-60"
              >
                {isSubmitting ? "Creating account..." : "Create free account"}
                <ArrowUpRight size={16} />
              </button>

              <div className="flex items-center gap-2 pt-1 text-[11px] text-neutral-500">
                <ShieldCheck size={14} className="shrink-0 text-[#00D2B1]" />
                <span>Your journal, portfolios, and risk rules sync securely to your account.</span>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifySignupOtp} className="mt-6 space-y-4">
              <div>
                <label htmlFor="signupOtp" className="block text-[11px] font-medium tracking-[.12em] text-neutral-400">
                  6-DIGIT VERIFICATION CODE
                </label>
                <div className="relative mt-2">
                  <KeyRound size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    id="signupOtp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="123456"
                    className="h-12 w-full rounded-xl border border-white/[0.09] bg-[#090C0B] pl-10 pr-4 font-mono text-base tracking-[0.35em] text-white placeholder-neutral-600 outline-none transition focus:border-[#00D2B1]/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || otp.length < 6}
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#00D2B1] text-sm font-medium text-[#04110E] transition hover:bg-[#4AE6CD] disabled:opacity-60"
              >
                {isSubmitting ? "Verifying..." : "Verify & open dashboard"}
                <ArrowUpRight size={16} />
              </button>

              <div className="flex items-center justify-between pt-1 text-xs text-neutral-400">
                <button
                  type="button"
                  onClick={() => {
                    setStep("form");
                    setOtp("");
                    setErrorMsg(null);
                  }}
                  className="transition hover:text-white"
                >
                  Change email
                </button>

                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={resendSeconds > 0 || isSubmitting}
                  className="inline-flex items-center gap-1.5 text-[#00D2B1] transition hover:text-[#4AE6CD] disabled:text-neutral-500"
                >
                  <RotateCcw size={13} />
                  {resendSeconds > 0 ? `Resend in ${resendSeconds}s` : isSubmitting ? "Sending..." : "Resend code"}
                </button>
              </div>
            </form>
          )}

          <p className="mt-6 border-t border-white/[0.06] pt-5 text-center text-xs text-neutral-400">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-[#00D2B1] transition hover:text-[#4AE6CD]">
              Log in
            </Link>
          </p>
        </div>
      </motion.div>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-center text-[11px] text-neutral-600 sm:flex-row sm:text-left">
        <span>Trading carries risk. EarnRave provides educational tools and market planning resources.</span>
        <div className="flex items-center gap-4">
          <Link href="/terms" className="transition hover:text-neutral-400">Terms of Use</Link>
          <Link href="/privacy" className="transition hover:text-neutral-400">Privacy Policy</Link>
        </div>
      </footer>
    </main>
  );
}
