"use client";

import { useState } from "react";
import { deleteOldTestSignals } from "./[id]/actions";

export default function CleanupOldSignalsButton() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setMessage("");

    try {
      const result = await deleteOldTestSignals();
      setMessage(`Deleted ${result.deleted?.length ?? 0} old signals.`);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Deletion failed."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-6 mb-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
      <p className="text-sm font-medium text-red-400">
        Remove old test signals
      </p>
      <p className="mt-1 text-xs text-neutral-400">
        This permanently deletes the five selected test signals and their
        linked records. ER-443 is protected.
      </p>

      <button
        type="button"
        disabled={pending}
        onClick={async () => {
          if (
            !window.confirm(
              "Permanently delete the five old test signals? ER-443 will remain untouched."
            )
          ) {
            return;
          }

          setPending(true);
          setMessage("");

          try {
            const result = await deleteOldTestSignals();
            setMessage(`Deleted ${result.deleted?.length ?? 0} old signals.`);
          } catch (error) {
            setMessage(
              error instanceof Error ? error.message : "Deletion failed."
            );
          } finally {
            setPending(false);
          }
        }}
        className="mt-3 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {pending ? "Deleting..." : "Delete old test signals"}
      </button>

      {message && (
        <p className="mt-3 text-xs text-neutral-300">{message}</p>
      )}
    </div>
  );
}
