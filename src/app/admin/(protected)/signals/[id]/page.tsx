
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPermission } from "@/lib/supabase/require-admin";
import SignalActions from "./signal-actions";
import AuditHistory from "./audit-history";
import type { AuditLog } from "./audit-actions";


function formatDate(value: string | null) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

const statusStyles: Record<string, string> = {
  draft: "border-neutral-700 bg-neutral-800/70 text-neutral-300",
  published: "border-blue-500/20 bg-blue-500/10 text-blue-400",
  running: "border-[#00D2B1]/20 bg-[#00D2B1]/10 text-[#00D2B1]",
  closed: "border-purple-500/20 bg-purple-500/10 text-purple-400",
  cancelled: "border-red-500/20 bg-red-500/10 text-red-400",
  invalid: "border-orange-500/20 bg-orange-500/10 text-orange-400",
};

export default async function SignalDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdminPermission("signals", "read");

  const { data: canManageSignals } = await supabase.rpc(
    "has_admin_permission",
    { p_product: "signals", p_access_level: "manage" }
  );

  const { data: signal, error } = await supabase
    .from("signals")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return (
      <main className="min-h-screen bg-[#080A0A] px-4 py-10 text-white sm:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
          <h1 className="font-semibold text-red-400">
            Could not load signal
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            {error.message}
          </p>
        </div>
      </main>
    );
  }

  if (!signal) notFound();

  const [
    { data: targets, error: targetsError },
    { data: updates, error: updatesError },
    { data: result },
    { data: auditData, error: auditError },
  ] = await Promise.all([
    supabase
      .from("signal_targets")
      .select("id, target_number, target_price")
      .eq("signal_id", id)
      .order("target_number", { ascending: true }),

    supabase
      .from("signal_updates")
      .select("id, action, note, created_at")
      .eq("signal_id", id)
      .order("created_at", { ascending: false }),

    supabase
      .from("signal_results")
      .select("outcome, final_r, realised_pnl, closed_at, notes")
      .eq("signal_id", id)
      .maybeSingle(),

    supabase.rpc("get_signal_audit_logs_page", {
      p_signal_id: id,
      p_page: 1,
      p_page_size: 10,
      p_event_type: "all",
    }),
  ]);

  const auditLogs = (auditData ?? []) as AuditLog[];

  const auditTotalCount = auditLogs[0]?.total_count ?? 0;

  const status = signal.status as string;
  const isBuy = signal.action === "BUY";
  const canEdit = ["draft", "published", "running"].includes(status);

  return (
    <main className="min-h-screen bg-[#080A0A] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Navigation */}
        <Link
          href="/admin/signals"
          className="inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
        >
          <span aria-hidden="true">←</span>
          Back to Signals
        </Link>

        {/* Signal Header */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#00D2B1]">
                SIGNAL DETAILS
              </p>

              <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                {signal.signal_code}
              </h1>

              <p className="mt-2 text-sm text-neutral-400">
                {signal.market} <span className="px-1.5">·</span>
                {signal.pair}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize ${
                  statusStyles[status] ??
                  "border-white/10 bg-white/5 text-neutral-300"
                }`}
              >
                {status}
              </span>

              {canManageSignals === true && canEdit && (
                <Link
                  href={`/admin/signals/${id}/edit`}
                  className="rounded-lg bg-[#00D2B1] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#00bfa3]"
                >
                  Edit Signal
                </Link>
              )}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/[0.06] pt-6 sm:grid-cols-4">
            <div>
              <p className="text-xs text-neutral-500">Market</p>
              <p className="mt-1.5 text-sm font-medium">{signal.market}</p>
            </div>

            <div>
              <p className="text-xs text-neutral-500">Pair</p>
              <p className="mt-1.5 text-sm font-medium">{signal.pair}</p>
            </div>

            <div>
              <p className="text-xs text-neutral-500">Direction</p>
              <p
                className={`mt-1.5 text-sm font-semibold ${
                  isBuy ? "text-[#00D2B1]" : "text-red-400"
                }`}
              >
                {signal.action}
              </p>
            </div>

            <div>
              <p className="text-xs text-neutral-500">Created</p>
              <p className="mt-1.5 text-sm font-medium">
                {formatDate(signal.created_at)}
              </p>
            </div>
          </div>
        </section>

        {/* Trade Information */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-base font-semibold">Trade information</h2>
            <p className="mt-1 text-sm text-neutral-500">
              The key prices and details for this signal.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/[0.06] bg-[#080A0A] p-4">
              <p className="text-xs text-neutral-500">Entry price</p>
              <p className="mt-2 text-lg font-semibold tabular-nums">
                {signal.entry_price}
              </p>
            </div>

            <div className="rounded-xl border border-red-500/10 bg-[#080A0A] p-4">
              <p className="text-xs text-neutral-500">Stop loss</p>
              <p className="mt-2 text-lg font-semibold tabular-nums text-red-400">
                {signal.stop_loss}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#080A0A] p-4">
              <p className="text-xs text-neutral-500">Published</p>
              <p className="mt-2 text-sm font-medium">
                {formatDate(signal.published_at)}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#080A0A] p-4">
              <p className="text-xs text-neutral-500">Last updated</p>
              <p className="mt-2 text-sm font-medium">
                {formatDate(signal.updated_at)}
              </p>
            </div>
          </div>
        </section>

        {/* Take-Profit Targets */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold">
              Take-profit targets
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Price levels set for this signal.
            </p>
          </div>

          {targetsError ? (
            <p className="text-sm text-red-400">
              Could not load targets: {targetsError.message}
            </p>
          ) : targets && targets.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {targets.map((target) => (
                <div
                  key={target.id}
                  className="flex items-center justify-between rounded-xl border border-[#00D2B1]/10 bg-[#00D2B1]/[0.035] p-4"
                >
                  <div>
                    <p className="text-xs text-neutral-500">
                      Target {target.target_number}
                    </p>
                    <p className="mt-1 text-lg font-semibold tabular-nums text-[#00D2B1]">
                      {target.target_price}
                    </p>
                  </div>

                  <span className="text-xs text-neutral-500">TP</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-neutral-500">
              No take-profit targets recorded.
            </p>
          )}
        </section>

        {/* Analysis and Entry Notes */}
        {(signal.analysis || signal.entry_note) && (
          <section className="grid gap-5 md:grid-cols-2">
            {signal.analysis && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
                <h2 className="text-base font-semibold">Market analysis</h2>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-neutral-300">
                  {signal.analysis}
                </p>
              </div>
            )}

            {signal.entry_note && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
                <h2 className="text-base font-semibold">Entry notes</h2>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-neutral-300">
                  {signal.entry_note}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Invalidation Details */}
        {status === "invalid" && (
          <section className="rounded-2xl border border-orange-500/20 bg-orange-500/[0.04] p-5">
            <h2 className="text-base font-semibold text-orange-400">
              Signal marked invalid
            </h2>

            <p className="mt-2 text-sm leading-6 text-neutral-300">
              {signal.invalid_reason || "No reason was recorded."}
            </p>

            <p className="mt-3 text-xs text-neutral-500">
              Invalidated on {formatDate(signal.invalidated_at)}
            </p>
          </section>
        )}

        {/* Recorded Result */}
        {result && (
          <section className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
            <h2 className="text-base font-semibold">Recorded result</h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-neutral-500">Outcome</p>
                <p className="mt-1.5 text-sm font-semibold capitalize">
                  {result.outcome}
                </p>
              </div>

              <div>
                <p className="text-xs text-neutral-500">Final R</p>
                <p className="mt-1.5 text-sm font-semibold">
                  {result.final_r ?? "—"}
                </p>
              </div>

              <div>
                <p className="text-xs text-neutral-500">Realised P&L</p>
                <p className="mt-1.5 text-sm font-semibold">
                  {result.realised_pnl ?? "—"}
                </p>
              </div>
            </div>

            {result.notes && (
              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm leading-6 text-neutral-400">
                {result.notes}
              </p>
            )}

            <p className="mt-3 text-xs text-neutral-500">
              Closed on {formatDate(result.closed_at)}
            </p>
          </section>
        )}

        {/* Signal Actions */}
        {canManageSignals === true && (
        <section className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold">Signal actions</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Manage the status of this signal.
            </p>
          </div>

          <SignalActions id={id} status={status} canManage={canManageSignals === true} />
        </section>
        )}

        {/* Admin Activity */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold">Admin activity</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Notes and actions recorded during signal management.
            </p>
          </div>

          {updatesError ? (
            <p className="text-sm text-red-400">
              Could not load activity: {updatesError.message}
            </p>
          ) : updates && updates.length > 0 ? (
            <div className="space-y-3">
              {updates.map((update) => (
                <div
                  key={update.id}
                  className="rounded-xl border border-white/[0.06] bg-[#080A0A] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium capitalize text-neutral-200">
                      {update.action.replaceAll("_", " ")}
                    </p>

                    <span className="text-xs text-neutral-500">
                      {formatDate(update.created_at)}
                    </span>
                  </div>

                  {update.note && (
                    <p className="mt-2 text-sm leading-6 text-neutral-400">
                      {update.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-neutral-500">
              No admin activity recorded.
            </p>
          )}
        </section>

        {/* Paginated Audit History */}
        {auditError ? (
          <section className="rounded-2xl border border-red-500/20 bg-[#101313] p-5 sm:p-6">
            <h2 className="text-base font-semibold">Audit history</h2>
            <p className="mt-3 text-sm text-red-400">
              Could not load audit history: {auditError.message}
            </p>
          </section>
        ) : (
          <AuditHistory
            signalId={id}
            initialLogs={auditLogs}
            initialTotalCount={auditTotalCount}
          />
        )}

      </div>
    </main>
  );
}
