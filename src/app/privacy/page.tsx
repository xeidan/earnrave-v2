import Link from "next/link";

export default function PrivacyPage() {
return (
<main className="min-h-screen bg-[#080A0A] px-4 py-12 text-white sm:px-6">
  <div className="mx-auto max-w-3xl rounded-3xl border border-white/[0.08] bg-[#0C0F0F] p-6 sm:p-10">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
      <Link href="/" className="inline-flex items-center gap-2.5">
        <img
          src="/earnrave-logo.svg"
          alt="EarnRave"
          className="h-6 w-auto object-contain"
          style={{ width: "auto" }}
        />
      </Link>
      <div className="flex items-center gap-4 text-xs text-neutral-400">
        <Link href="/terms" className="hover:text-[#00D2B1]">
          Terms of Service
        </Link>
        <Link href={process.env.NODE_ENV === "production" ? "https://earnrave.com/login" : "/login"} className="hover:text-[#00D2B1]">
          Log in
        </Link>
      </div>
    </div>

    <p className="mt-6 text-xs font-medium uppercase tracking-wider text-[#00D2B1]">
      Legal · Effective November 29, 2026
    </p>
    <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
      Privacy Policy
    </h1>
    <p className="mt-3 text-sm leading-6 text-neutral-400">
      This Privacy Policy explains how EarnRave collects, stores, and uses information when you
      create an account, log trades, and use our workspace.
    </p>

    <div className="mt-8 space-y-6 text-sm leading-6 text-neutral-300">
      <section>
        <h2 className="text-base font-semibold text-white">1. Information We Collect</h2>
        <p className="mt-2 text-neutral-400">
          We collect your email address and authentication session data when you sign up or sign
          in, along with the portfolios, trade entries, playbook notes, theme preferences, and
          lesson progress you save inside EarnRave.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-white">2. How We Store & Protect Data</h2>
        <p className="mt-2 text-neutral-400">
          Authenticated account and workspace records are stored using Supabase with access
          controls designed so users only access their own records. When signed out or using
          local guest/demo preferences, certain UI state may also be stored locally in your
          browser via cookies or local storage.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-white">3. How We Use Information</h2>
        <p className="mt-2 text-neutral-400">
          We use your information to authenticate sessions, sync your portfolios and journal
          entries across visits, calculate performance metrics, and improve reliability and
          security. We do not sell your personal journal data to third-party advertisers.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-white">4. Your Choices & Retention</h2>
        <p className="mt-2 text-neutral-400">
          You can update your workspace entries, sign out at any time, or clear browser cookies
          and local storage. If you need assistance with account or data removal, contact our
          support team through your account settings.
        </p>
      </section>
    </div>
  </div>
</main>
);
}
