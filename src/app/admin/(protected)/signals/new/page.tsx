
import Link from "next/link";
import { requireAdminPermission } from "@/lib/supabase/require-admin";
import SignalForm from "./signal-form";

export default async function NewSignalPage() {
  const { supabase, user } = await requireAdminPermission("signals", "manage");

  const { data: draft, error } = await supabase
    .from("signals")
    .select(
      "id, signal_code, market, pair, action, entry_price, stop_loss, analysis, entry_note"
    )
    .eq("created_by", user.id)
    .eq("status", "draft")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let initialDraft = null;

  if (draft) {
    const { data: targets, error: targetsError } = await supabase
      .from("signal_targets")
      .select("target_price")
      .eq("signal_id", draft.id)
      .order("target_number", { ascending: true });

    if (targetsError) {
      return (
        <main className="min-h-screen bg-[#080A0A] p-8 text-white">
          <p className="text-red-400">
            Could not load draft targets: {targetsError.message}
          </p>
        </main>
      );
    }

    initialDraft = {
      id: draft.id,
      signalCode: draft.signal_code,
      market: draft.market,
      pair: draft.pair,
      action: draft.action,
      entryPrice: String(draft.entry_price),
      stopLoss: String(draft.stop_loss),
      targetPrices: (targets ?? []).map((target) =>
        String(target.target_price)
      ),
      analysis: draft.analysis ?? "",
      entryNote: draft.entry_note ?? "",
    };
  }

  if (error) {
    return (
      <main className="min-h-screen bg-[#080A0A] p-8 text-white">
        <p className="text-red-400">
          Could not load your draft: {error.message}
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080A0A] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/admin/signals"
          className="mb-5 inline-block text-sm text-neutral-400 hover:text-white"
        >
          ← Back to Signals
        </Link>

        <div className="mb-8">
          <p className="text-xs font-semibold tracking-widest text-[#00D2B1]">
            SIGNAL MANAGEMENT
          </p>
          <h1 className="mt-3 text-3xl font-semibold">
            {initialDraft ? "Continue Draft" : "Create Signal"}
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Your work is saved automatically when the required fields are valid.
          </p>
        </div>

        <SignalForm initialDraft={initialDraft} />
      </div>
    </main>
  );
}
