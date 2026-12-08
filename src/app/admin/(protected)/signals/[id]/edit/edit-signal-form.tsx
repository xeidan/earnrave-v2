
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  updateSignal,
  type EditSignalInput,
} from "../actions";

type Props = {
  initialData: EditSignalInput;
};

export default function EditSignalForm({ initialData }: Props) {
  const router = useRouter();

  const [form, setForm] = useState<EditSignalInput>(initialData);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[#080A0A] px-4 py-3 text-sm text-white outline-none focus:border-[#00D2B1]";

  const labelClass = "mb-2 block text-sm text-neutral-300";

  function update<K extends keyof EditSignalInput>(
    field: K,
    value: EditSignalInput[K]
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

  function validate() {
    const entry = Number(form.entryPrice);
    const stop = Number(form.stopLoss);
    const targets = form.targetPrices.map(Number);

    if (!form.signalCode.trim()) return "Enter a signal code.";
    if (!["Forex", "Crypto", "Gold"].includes(form.market)) {
      return "Select a valid market.";
    }
    if (!form.pair.trim()) return "Enter a trading pair.";
    if (!["BUY", "SELL"].includes(form.action)) {
      return "Select BUY or SELL.";
    }
    if (!Number.isFinite(entry) || entry <= 0) {
      return "Enter a valid entry price.";
    }
    if (!Number.isFinite(stop) || stop <= 0) {
      return "Enter a valid stop-loss price.";
    }
    if (form.targetPrices.length < 1 || form.targetPrices.length > 5) {
      return "Add between 1 and 5 targets.";
    }
    if (targets.some((price) => !Number.isFinite(price) || price <= 0)) {
      return "Every target must be a valid positive price.";
    }

    if (form.action === "BUY") {
      if (stop >= entry) return "BUY stop loss must be below entry.";
      if (targets.some((price) => price <= entry)) {
        return "BUY targets must be above entry.";
      }
      if (targets.some((price, i) => i > 0 && price <= targets[i - 1])) {
        return "BUY targets must increase in order.";
      }
    }

    if (form.action === "SELL") {
      if (stop <= entry) return "SELL stop loss must be above entry.";
      if (targets.some((price) => price >= entry)) {
        return "SELL targets must be below entry.";
      }
      if (targets.some((price, i) => i > 0 && price >= targets[i - 1])) {
        return "SELL targets must decrease in order.";
      }
    }

    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validate();

    if (validationError) {
      setMessage(validationError);
      return;
    }

    setSaving(true);
    setMessage("Saving changes...");

    const result = await updateSignal(form);

    setSaving(false);

    if (result.error) {
      setMessage(result.error);
      return;
    }

    router.push(`/admin/signals/${form.id}`);
    router.refresh();
  }

  function removeTarget(index: number) {
    if (form.targetPrices.length <= 1) return;

    update(
      "targetPrices",
      form.targetPrices.filter((_, i) => i !== index)
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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
            maxLength={50}
            className={inputClass}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="market" className={labelClass}>
              Market
            </label>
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
            <label htmlFor="pair" className={labelClass}>
              Trading Pair
            </label>
            <input
              id="pair"
              value={form.pair}
              onChange={(e) => update("pair", e.target.value)}
              maxLength={50}
              className={inputClass}
            />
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
            <label htmlFor="entryPrice" className={labelClass}>
              Entry Price
            </label>
            <input
              id="entryPrice"
              type="number"
              step="any"
              min="0"
              value={form.entryPrice}
              onChange={(e) => update("entryPrice", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="stopLoss" className={labelClass}>
              Stop Loss
            </label>
            <input
              id="stopLoss"
              type="number"
              step="any"
              min="0"
              value={form.stopLoss}
              onChange={(e) => update("stopLoss", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm text-neutral-300">
              Take-Profit Targets
            </label>
            <span className="text-xs text-neutral-500">
              {form.targetPrices.length}/5
            </span>
          </div>

          <div className="space-y-3">
            {form.targetPrices.map((target, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="w-8 shrink-0 text-xs text-neutral-500">
                  TP{index + 1}
                </span>

                <input
                  type="number"
                  step="any"
                  min="0"
                  value={target}
                  onChange={(e) => updateTarget(index, e.target.value)}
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
            ))}
          </div>

          {form.targetPrices.length < 5 && (
            <button
              type="button"
              onClick={() =>
                update("targetPrices", [...form.targetPrices, ""])
              }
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
          <label htmlFor="analysis" className={labelClass}>
            Analysis
          </label>
          <textarea
            id="analysis"
            rows={5}
            maxLength={10000}
            value={form.analysis}
            onChange={(e) => update("analysis", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="entryNote" className={labelClass}>
            Entry Notes
          </label>
          <textarea
            id="entryNote"
            rows={3}
            maxLength={5000}
            value={form.entryNote}
            onChange={(e) => update("entryNote", e.target.value)}
            className={inputClass}
          />
        </div>
      </section>

      {message && (
        <p
          role="status"
          className={`rounded-lg border p-4 text-sm ${
            message.includes("Saving")
              ? "border-white/10 text-neutral-300"
              : "border-red-500/20 bg-red-500/5 text-red-400"
          }`}
        >
          {message}
        </p>
      )}

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push(`/admin/signals/${form.id}`)}
          className="rounded-lg border border-white/10 px-5 py-3 text-sm text-neutral-300"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-[#00D2B1] px-5 py-3 text-sm font-semibold text-black disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
