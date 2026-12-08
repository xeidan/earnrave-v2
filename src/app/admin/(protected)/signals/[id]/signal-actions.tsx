
"use client";

import { useState } from "react";
import {
  cancelSignal,
  deleteDraft,
  invalidateSignal,
  publishDraft,
  recordSignalResult,
} from "./actions";

type Props = {
  id: string;
  status: string;
  canManage: boolean;
};

export default function SignalActions({ id, status, canManage }: Props) {
  const [reason, setReason] = useState("");
  const [deleteConfirmation, setDeleteConfirmation] = useState("");

  const active = status === "published" || status === "running";

  return (
    <div className="space-y-5">
      {!canManage && (
        <p className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-400">
          You have read-only access to signals. You cannot change this signal.
        </p>
      )}

      {canManage && active && (
        <>
          <form action={invalidateSignal} className="space-y-3 rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
            <input type="hidden" name="id" value={id} />
            <h3 className="font-semibold text-orange-400">Mark signal invalid</h3>
            <p className="text-sm text-neutral-400">
              Use this when the signal contains incorrect information or should no longer be trusted.
            </p>
            <textarea
              name="reason"
              required
              minLength={10}
              maxLength={2000}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Explain why this signal is invalid..."
              className="w-full rounded-lg border border-white/10 bg-[#080A0A] p-3 text-sm text-white outline-none focus:border-orange-400"
            />
            <button
              type="submit"
              disabled={reason.trim().length < 10}
              className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-black disabled:opacity-40"
            >
              Mark as Invalid
            </button>
          </form>

          <form action={cancelSignal} className="space-y-3 rounded-xl border border-red-500/20 bg-red-500/5 p-5">
            <input type="hidden" name="id" value={id} />
            <h3 className="font-semibold text-red-400">Cancel signal</h3>
            <p className="text-sm text-neutral-400">
              Use this when a valid signal is no longer active.
            </p>
            <textarea
              name="note"
              maxLength={2000}
              placeholder="Optional cancellation reason..."
              className="w-full rounded-lg border border-white/10 bg-[#080A0A] p-3 text-sm text-white outline-none focus:border-red-400"
            />
            <button
              type="submit"
              className="rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
            >
              Cancel Signal
            </button>
          </form>
        </>
      )}

      {canManage && active && (
        <form
          action={recordSignalResult}
          onSubmit={(event) => {
            if (!window.confirm("Record this result and close the signal? This cannot be undone.")) {
              event.preventDefault();
            }
          }}
          className="space-y-3 rounded-xl border border-purple-500/20 bg-purple-500/5 p-5"
        >
          <input type="hidden" name="id" value={id} />
          <h3 className="font-semibold text-purple-300">Record signal result</h3>
          <p className="text-sm text-neutral-400">Record the final outcome. This will close the signal.</p>

          <label className="block text-sm text-neutral-300">Outcome</label>
          <select name="outcome" required defaultValue="" className="w-full rounded-lg border border-white/10 bg-[#080A0A] p-3 text-sm text-white">
            <option value="" disabled>Select outcome</option>
            <option value="win">Win</option>
            <option value="loss">Loss</option>
            <option value="breakeven">Breakeven</option>
          </select>

          <label className="block text-sm text-neutral-300">Final R (optional)</label>
          <input name="final_r" type="number" step="0.01" placeholder="e.g. 3 or -1" className="w-full rounded-lg border border-white/10 bg-[#080A0A] p-3 text-sm text-white" />

          <label className="block text-sm text-neutral-300">Notes (optional)</label>
          <textarea name="notes" maxLength={2000} placeholder="Add a note about the result..." className="w-full rounded-lg border border-white/10 bg-[#080A0A] p-3 text-sm text-white outline-none focus:border-purple-400" />

          <button type="submit" className="rounded-lg bg-purple-500 px-4 py-2 text-sm font-semibold text-white">
            Record Result & Close Signal
          </button>
        </form>
      )}

      {canManage && status === "draft" && (
  <form
    action={publishDraft}
    onSubmit={(event) => {
      if (!window.confirm("Publish this signal? It will become visible to users.")) {
        event.preventDefault();
      }
    }}
    className="space-y-3 rounded-xl border border-[#00D2B1]/20 bg-[#00D2B1]/5 p-5"
  >
    <input type="hidden" name="id" value={id} />

    <h3 className="font-semibold text-[#00D2B1]">
      Publish signal
    </h3>

    <p className="text-sm text-neutral-400">
      Publishing makes this signal visible to users.
    </p>

    <button
      type="submit"
      className="rounded-lg bg-[#00D2B1] px-4 py-2 text-sm font-semibold text-black"
    >
      Publish Signal
    </button>
  </form>
)}

      {canManage && status === "draft" && (
        <form
          action={deleteDraft}
          onSubmit={(event) => {
            if (
              !window.confirm(
                "Permanently delete this draft? This cannot be undone."
              )
            ) {
              event.preventDefault();
            }
          }}
          className="space-y-3 rounded-xl border border-red-500/20 bg-red-500/5 p-5"
        >
          <input type="hidden" name="id" value={id} />
          <h3 className="font-semibold text-red-400">Delete draft</h3>
          <p className="text-sm text-neutral-400">
            This permanently removes the draft and its targets. Published signals cannot be deleted here.
          </p>
          <label className="block text-sm text-neutral-300" htmlFor="deleteConfirmation">
            Type DELETE to confirm
          </label>
          <input
            id="deleteConfirmation"
            name="confirmation"
            value={deleteConfirmation}
            onChange={(event) => setDeleteConfirmation(event.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#080A0A] p-3 text-sm text-white outline-none focus:border-red-400"
          />
          <button
            type="submit"
            disabled={deleteConfirmation !== "DELETE"}
            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            Permanently Delete Draft
          </button>
        </form>
      )}

      {status === "invalid" && (
        <p className="rounded-lg border border-orange-500/20 bg-orange-500/5 p-4 text-sm text-orange-300">
          This signal has been marked invalid. Its record has been preserved.
        </p>
      )}

      {status === "cancelled" && (
        <p className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-300">
          This signal has been cancelled.
        </p>
      )}

      {status === "closed" && (
        <p className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-4 text-sm text-purple-300">
          This signal is closed. Its record is preserved.
        </p>
      )}
    </div>
  );
}
