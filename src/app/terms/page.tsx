import Link from "next/link";

export default function TermsPage() {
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
        <Link href="/privacy" className="hover:text-[#00D2B1]">
          Privacy Policy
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
      Terms of Service
    </h1>
    <p className="mt-3 text-sm leading-6 text-neutral-400">
      These Terms of Service govern your access to and use of EarnRave, including our trade
      journaling tools, risk calculators, educational modules, and AI-Analytics features.
    </p>

    <div className="mt-8 space-y-6 text-sm leading-6 text-neutral-300">
      <section>
        <h2 className="text-base font-semibold text-white">1. Not Financial or Investment Advice</h2>
        <p className="mt-2 text-neutral-400">
          EarnRave provides journaling, performance tracking, educational resources, and analytical
          summaries for informational purposes only. Nothing on EarnRave constitutes financial,
          investment, legal, or tax advice, nor a recommendation to buy or sell any currency pair,
          commodity, digital asset, or financial instrument. Trading leveraged markets carries a
          high risk of loss.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-white">2. Accounts & OTP Authentication</h2>
        <p className="mt-2 text-neutral-400">
          You are responsible for maintaining the confidentiality of your account credentials and
          one-time passcodes (OTPs) used to sign in. You agree to provide accurate account
          information and notify us promptly of any unauthorized access.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-white">3. Portfolios, Demo Mode & User Data</h2>
        <p className="mt-2 text-neutral-400">
          Portfolio balances, risk settings, trade logs, and playbook notes entered into EarnRave
          are recorded for your personal tracking. Demo mode uses sample data for demonstration
          purposes and does not execute live broker trades.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-white">4. Acceptable Use & Limitation of Liability</h2>
        <p className="mt-2 text-neutral-400">
          You agree not to misuse, scrape, disrupt, or attempt unauthorized access to EarnRave
          services or infrastructure. To the maximum extent permitted by law, EarnRave is provided
          &ldquo;as is&rdquo; without warranties, and we are not liable for trading losses,
          missed opportunities, or indirect damages arising from your use of the platform.
        </p>
      </section>
    </div>
  </div>
</main>
);
}
