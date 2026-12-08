
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const supabase = createClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function sendCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        shouldCreateUser: false,
      },
    });

    setLoading(false);

    if (error) {
      setMessage("Unable to send the code. Please try again.");
      return;
    }

    setStep("otp");
    setMessage("If this account is eligible, a verification code will be sent.");
  }

  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: otp.trim(),
      type: "email",
    });

    if (error) {
      setLoading(false);
      setMessage("Invalid or expired code. Please try again.");
      return;
    }

    // Check the private admin allowlist through the database function.
    const { data: isAdmin, error: adminError } = await supabase.rpc(
      "is_earnrave_admin_user"
    );

    if (adminError || isAdmin !== true) {
      await supabase.auth.signOut();
      setLoading(false);
      setMessage("Access denied. This account is not an approved administrator.");
      return;
    }

    const { error: auditError } = await supabase.rpc("log_admin_event", {
  p_event_type: "admin_login",
  p_entity_type: "admin_session",
  p_details: {
    method: "email_otp",
  },
});

if (auditError) {
  await supabase.auth.signOut();
  setLoading(false);
  setMessage("Unable to record your login. Please try again.");
  return;
}

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080A0A] px-5 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0C0F0F] p-8">
        <div className="mb-8 text-center">
          <ShieldCheck className="mx-auto mb-4 text-[#00D2B1]" size={36} />
          <p className="text-xs tracking-[.2em] text-[#00D2B1]">
            EARNRAVE ADMIN
          </p>
          <h1 className="mt-3 text-2xl font-semibold">
            {step === "email" ? "Administrator login" : "Verify your identity"}
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            {step === "email"
              ? "Enter your registered administrator email."
              : `Enter the verification code sent to ${email}.`}
          </p>
        </div>

        {message && (
          <p
            role="status"
            className="mb-5 rounded-xl bg-white/5 p-3 text-sm text-neutral-300"
          >
            {message}
          </p>
        )}

        {step === "email" ? (
          <form onSubmit={sendCode} className="space-y-4">
            <label className="block text-xs text-neutral-400">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="h-12 w-full rounded-xl border border-white/10 bg-[#080A0A] px-4 text-sm outline-none focus:border-[#00D2B1]"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#00D2B1] font-semibold text-[#04110E] disabled:opacity-50"
            >
              {loading ? "Sending code..." : "Send verification code"}
              <ArrowRight size={16} />
            </button>
          </form>
        ) : (
          <form onSubmit={verifyCode} className="space-y-4">
            <label className="block text-xs text-neutral-400">
              SIX-DIGIT CODE
            </label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              required
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              className="h-14 w-full rounded-xl border border-white/10 bg-[#080A0A] px-4 text-center font-mono text-xl tracking-[.5em] outline-none focus:border-[#00D2B1]"
            />
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="h-12 w-full rounded-xl bg-[#00D2B1] font-semibold text-[#04110E] disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify and open dashboard"}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep("email");
                setOtp("");
                setMessage("");
              }}
              className="w-full text-sm text-neutral-400 hover:text-white"
            >
              Use another email
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
