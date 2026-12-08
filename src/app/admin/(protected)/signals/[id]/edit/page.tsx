
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPermission } from "@/lib/supabase/require-admin";
import EditSignalForm from "./edit-signal-form";

export default async function EditSignalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdminPermission("signals", "manage");

  const { data: signal, error } = await supabase
    .from("signals")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load signal: ${error.message}`);
  }

  if (!signal) notFound();

  if (!["draft", "published", "running"].includes(signal.status)) {
    return (
      <main className="min-h-screen bg-[#080A0A] px-4 py-10 text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <Link
            href={`/admin/signals/${id}`}
            className="text-sm text-neutral-400 hover:text-white"
          >
            ← Back to Signal
          </Link>

          <div className="mt-8 rounded-xl border border-orange-500/20 bg-orange-500/5 p-6">
            <h1 className="text-xl font-semibold">Editing unavailable</h1>
            <p className="mt-2 text-sm text-neutral-400">
              Signals with the status "{signal.status}" cannot be edited.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const { data: targets, error: targetsError } = await supabase
    .from("signal_targets")
    .select("target_price")
    .eq("signal_id", id)
    .order("target_number", { ascending: true });

  if (targetsError) {
    throw new Error(`Could not load targets: ${targetsError.message}`);
  }

  return (
    <main className="min-h-screen bg-[#080A0A] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href={`/admin/signals/${id}`}
          className="text-sm text-neutral-400 hover:text-white"
        >
          ← Back to Signal
        </Link>

        <div className="mb-8 mt-6">
          <p className="text-xs font-semibold tracking-widest text-[#00D2B1]">
            SIGNAL MANAGEMENT
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Edit {signal.signal_code}
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Current status: {signal.status}
          </p>
        </div>

        <EditSignalForm
          initialData={{
            id: signal.id,
            signalCode: signal.signal_code,
            market: signal.market,
            pair: signal.pair,
            action: signal.action,
            entryPrice: String(signal.entry_price),
            stopLoss: String(signal.stop_loss),
            targetPrices:
              targets && targets.length > 0
                ? targets.map((target) => String(target.target_price))
                : [""],
            analysis: signal.analysis ?? "",
            entryNote: signal.entry_note ?? "",
          }}
        />
      </div>
    </main>
  );
}
