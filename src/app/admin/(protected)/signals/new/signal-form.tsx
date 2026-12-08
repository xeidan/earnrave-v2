
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  publishSignal,
  saveSignalDraft,
  type SignalDraftInput,
} from "./actions";

type Props = {
  initialDraft: SignalDraftInput | null;
};

const emptyForm: SignalDraftInput = {
  id: null,
  signalCode: "",
  market: "Forex",
  pair: "",
  action: "BUY",
  entryPrice: "",
  stopLoss: "",
  targetPrices: [""],
  analysis: "",
  entryNote: "",
};

const storageKey = "earnrave-signal-draft";

function validateForm(form: SignalDraftInput) {
  const errors: Record<string, string> = {};

  const entry = Number(form.entryPrice);
  const stop = Number(form.stopLoss);
  const targets = form.targetPrices.map(Number);

  if (!form.signalCode.trim()) errors.signalCode = "Enter a signal code.";
  if (!form.pair.trim()) errors.pair = "Enter a trading pair.";

  if (!form.entryPrice || !Number.isFinite(entry) || entry <= 0) {
    errors.entryPrice = "Enter a valid entry price.";
  }

  if (!form.stopLoss || !Number.isFinite(stop) || stop <= 0) {
    errors.stopLoss = "Enter a valid stop-loss price.";
  }

  if (form.targetPrices.length < 1 || form.targetPrices.length > 5) {
    errors.targetPrices = "Add between 1 and 5 targets.";
  } else if (targets.some((price) => !Number.isFinite(price) || price <= 0)) {
    errors.targetPrices = "Enter a valid price for every target.";
  }

  if (!errors.entryPrice && !errors.stopLoss) {
    if (form.action === "BUY" && stop >= entry) {
      errors.stopLoss = "BUY stop loss must be below entry.";
    }

    if (form.action === "SELL" && stop <= entry) {
      errors.stopLoss = "SELL stop loss must be above entry.";
    }
  }

  if (!errors.entryPrice && !errors.targetPrices) {
    if (form.action === "BUY") {
      if (
        targets.some((price) => price <= entry) ||
        targets.some((price, i) => i > 0 && price <= targets[i - 1])
      ) {
        errors.targetPrices =
          "BUY targets must be above entry and increase in order.";
      }
    }

    if (form.action === "SELL") {
      if (
        targets.some((price) => price >= entry) ||
        targets.some((price, i) => i > 0 && price >= targets[i - 1])
      ) {
        errors.targetPrices =
          "SELL targets must be below entry and decrease in order.";
      }
    }
  }

  return errors;
}

export default function SignalForm({ initialDraft }: Props) {
  const router = useRouter();

  const [form, setForm] = useState<SignalDraftInput>(
    initialDraft ?? emptyForm
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const lastSavedRef = useRef("");
  const initializedRef = useRef(false);

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[#080A0A] px-4 py-3 text-sm text-white outline-none focus:border-[#00D2B1]";

  const labelClass = "mb-2 block text-sm text-neutral-300";

  function update<K extends keyof SignalDraftInput>(
    field: K,
    value: SignalDraftInput[K]
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    setMessage("");
  }

  function updateTarget(index: number, value: string) {
    setForm((current) => ({
      ...current,
      targetPrices: current.targetPrices.map((target, i) =>
        i === index ? value : target
      ),
    }));
    setMessage("");
  }

  function addTarget() {
    if (form.targetPrices.length < 5) {
      update("targetPrices", [...form.targetPrices, ""]);
    }
  }

  function removeTarget(index: number) {
    if (form.targetPrices.length > 1) {
      update(
        "targetPrices",
        form.targetPrices.filter((_, i) => i !== index)
      );
    }
  }

  // Restore incomplete browser backup when there is no database draft.
  useEffect(() => {
    if (!initialDraft) {
      try {
        const backup = localStorage.getItem(storageKey);

        if (backup) {
          const parsed = JSON.parse(backup) as SignalDraftInput;
          setForm({ ...emptyForm, ...parsed, id: null });
          setMessage("Recovered your unfinished browser draft.");
        }
      } catch {
        localStorage.removeItem(storageKey);
      }
    }

    initializedRef.current = true;
  }, [initialDraft]);

  // Keep a local backup, including incomplete entries.
  useEffect(() => {
    if (!initializedRef.current) return;

    try {
      localStorage.setItem(storageKey, JSON.stringify(form));
    } catch {
      setMessage("Browser backup is unavailable. Check your browser storage.");
    }
  }, [form]);

  // Save valid drafts automatically after the user pauses typing.
  useEffect(() => {
    const fieldErrors = validateForm(form);
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) return;

    const signature = JSON.stringify({
      ...form,
      id: null,
    });

    if (signature === lastSavedRef.current) return;

    const timeout = setTimeout(async () => {
      setSaving(true);
      setMessage("Saving draft...");

      const result = await saveSignalDraft(form);

      setSaving(false);

      if (result.error) {
        setMessage(`Save failed: ${result.error}`);
        setErrors(result.fieldErrors ?? {});
        return;
      }

      lastSavedRef.current = signature;

      if (result.id && result.id !== form.id) {
        setForm((current) => ({ ...current, id: result.id! }));
      }

      setMessage("Draft saved automatically.");
    }, 1000);

    return () => clearTimeout(timeout);
  }, [form]);

  async function handlePublish() {
    const fieldErrors = validateForm(form);
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) {
      setMessage("Please correct the highlighted fields.");
      return;
    }

    setPublishing(true);
    setMessage("Publishing signal...");

    const result = await publishSignal(form);

    setPublishing(false);

    if (result.error) {
      setMessage(result.error);
      return;
    }

    localStorage.removeItem(storageKey);
    router.push("/admin/signals");
    router.refresh();
  }

  function startNewSignal() {
    if (
      !window.confirm(
        "Start a new signal? Your current draft will remain saved in the database."
      )
    ) {
      return;
    }

    lastSavedRef.current = "";
    setForm(emptyForm);
    setErrors({});
    setMessage("Started a new signal. Your previous draft is still saved.");
  }

  function fieldError(name: string) {
    return errors[name] ? (
      <p className="mt-2 text-xs text-red-400">{errors[name]}</p>
    ) : null;
  }

  return (
    <div className="space-y-6">
      {initialDraft && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#00D2B1]/20 bg-[#00D2B1]/5 p-4">
          <p className="text-sm text-[#00D2B1]">
            You are editing an unfinished draft.
          </p>
          <button
            type="button"
            onClick={startNewSignal}
            className="text-sm text-neutral-300 underline"
          >
            Start a new signal
          </button>
        </div>
      )}

      <section className="space-y-5 rounded-xl border border-white/10 bg-[#101313] p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Basic Information</h2>

        <div>
          <label htmlFor="signalCode" className={labelClass}>
            Signal Code
          </label>
          <input
            id="signalCode"
            value={form.signalCode}
            onChange={(e) => update("signalCode", e.target.value)}
            placeholder="e.g. ER-001"
            maxLength={50}
            className={inputClass}
          />
          {fieldError("signalCode")}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="market" className={labelClass}>Market</label>
            <select
              id="market"
              value={form.market}
              onChange={(e) => update("market", e.target.value)}
              className={inputClass}
            >
              <option value="Forex">Forex</option>
              <option value="Crypto">Crypto</option>
              <option value="Gold">Gold</option>
            </select>
          </div>

          <div>
            <label htmlFor="pair" className={labelClass}>Trading Pair</label>
            <input
              id="pair"
              value={form.pair}
              onChange={(e) => update("pair", e.target.value)}
              placeholder="e.g. EUR/USD"
              maxLength={50}
              className={inputClass}
            />
            {fieldError("pair")}
          </div>
        </div>

        <div>
          <label className={labelClass}>Trade Direction</label>
          <div className="grid grid-cols-2 gap-3">
            {(["BUY", "SELL"] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => update("action", direction)}
                className={`rounded-lg border px-4 py-3 text-sm font-semibold ${
                  form.action === direction
                    ? direction === "BUY"
                      ? "border-[#00D2B1] bg-[#00D2B1]/10 text-[#00D2B1]"
                      : "border-red-400 bg-red-400/10 text-red-400"
                    : "border-white/10 text-neutral-400"
                }`}
              >
                {direction}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-5 rounded-xl border border-white/10 bg-[#101313] p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Trade Prices</h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="entryPrice" className={labelClass}>Entry Price</label>
            <input
              id="entryPrice"
              type="number"
              step="any"
              min="0"
              value={form.entryPrice}
              onChange={(e) => update("entryPrice", e.target.value)}
              className={inputClass}
            />
            {fieldError("entryPrice")}
          </div>

          <div>
            <label htmlFor="stopLoss" className={labelClass}>Stop Loss</label>
            <input
              id="stopLoss"
              type="number"
              step="any"
              min="0"
              value={form.stopLoss}
              onChange={(e) => update("stopLoss", e.target.value)}
              className={inputClass}
            />
            {fieldError("stopLoss")}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm text-neutral-300">Take-Profit Targets</label>
            <span className="text-xs text-neutral-500">
              {form.targetPrices.length}/5
            </span>
          </div>

          <div className="space-y-3">
            {form.targetPrices.map((target, index) => (
              <div key={index}>
                <div className="flex items-center gap-3">
                  <span className="w-8 shrink-0 text-xs text-neutral-500">
                    TP{index + 1}
                  </span>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={target}
                    onChange={(e) => updateTarget(index, e.target.value)}
                    placeholder="Target price"
                    className={inputClass}
                  />

                  {form.targetPrices.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTarget(index)}
                      className="text-xs text-red-400"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {fieldError("targetPrices")}

          {form.targetPrices.length < 5 && (
            <button
              type="button"
              onClick={addTarget}
              className="mt-4 text-sm text-[#00D2B1]"
            >
              + Add another target
            </button>
          )}
        </div>
      </section>

      <section className="space-y-5 rounded-xl border border-white/10 bg-[#101313] p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Trade Analysis</h2>

        <div>
          <label htmlFor="analysis" className={labelClass}>Analysis</label>
          <textarea
            id="analysis"
            rows={5}
            maxLength={10000}
            value={form.analysis}
            onChange={(e) => update("analysis", e.target.value)}
            placeholder="Explain why this trade setup is valid..."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="entryNote" className={labelClass}>Entry Notes</label>
          <textarea
            id="entryNote"
            rows={3}
            maxLength={5000}
            value={form.entryNote}
            onChange={(e) => update("entryNote", e.target.value)}
            placeholder="Add important entry instructions..."
            className={inputClass}
          />
        </div>
      </section>

      <div
        aria-live="polite"
        className="rounded-lg border border-white/10 bg-[#101313] p-4 text-sm"
      >
        <p className={message.startsWith("Save failed") ? "text-red-400" : "text-neutral-300"}>
          {saving ? "Saving draft..." : message || "Your unfinished entries are kept in this browser."}
        </p>
      </div>

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push("/admin/signals")}
          className="rounded-lg border border-white/10 px-5 py-3 text-sm text-neutral-300"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handlePublish}
          disabled={publishing || saving}
          className="rounded-lg bg-[#00D2B1] px-5 py-3 text-sm font-semibold text-black disabled:opacity-50"
        >
          {publishing ? "Publishing..." : "Publish Signal"}
        </button>
      </div>
    </div>
  );
}
