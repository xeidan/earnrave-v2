
"use server";

import { revalidatePath } from "next/cache";
import { requireAdminPermission } from "@/lib/supabase/require-admin";

export type SignalDraftInput = {
  id: string | null;
  signalCode: string;
  market: string;
  pair: string;
  action: string;
  entryPrice: string;
  stopLoss: string;
  targetPrices: string[];
  analysis: string;
  entryNote: string;
};

export type SignalActionResult = {
  id?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
};

function validate(input: SignalDraftInput) {
  const errors: Record<string, string> = {};

  const entry = Number(input.entryPrice);
  const stop = Number(input.stopLoss);
  const targets = input.targetPrices.map(Number);

  if (!input.signalCode.trim()) {
    errors.signalCode = "Enter a signal code.";
  }

  if (!["Forex", "Crypto", "Gold"].includes(input.market)) {
    errors.market = "Select a valid market.";
  }

  if (!input.pair.trim()) {
    errors.pair = "Enter a trading pair.";
  }

  if (!["BUY", "SELL"].includes(input.action)) {
    errors.action = "Select BUY or SELL.";
  }

  if (!input.entryPrice || !Number.isFinite(entry) || entry <= 0) {
    errors.entryPrice = "Enter a valid entry price.";
  }

  if (!input.stopLoss || !Number.isFinite(stop) || stop <= 0) {
    errors.stopLoss = "Enter a valid stop-loss price.";
  }

  if (input.targetPrices.length < 1 || input.targetPrices.length > 5) {
    errors.targetPrices = "Add between 1 and 5 targets.";
  } else if (
    targets.some((price) => !Number.isFinite(price) || price <= 0)
  ) {
    errors.targetPrices = "Every target must have a valid positive price.";
  }

  if (!errors.entryPrice && !errors.stopLoss) {
    if (input.action === "BUY" && stop >= entry) {
      errors.stopLoss = "For a BUY, stop loss must be below entry.";
    }

    if (input.action === "SELL" && stop <= entry) {
      errors.stopLoss = "For a SELL, stop loss must be above entry.";
    }
  }

  if (
    !errors.entryPrice &&
    !errors.targetPrices &&
    targets.length > 0
  ) {
    if (input.action === "BUY") {
      if (
        targets.some((price) => price <= entry) ||
        targets.some((price, index) =>
          index > 0 ? price <= targets[index - 1] : false
        )
      ) {
        errors.targetPrices =
          "BUY targets must be above entry and increase in order.";
      }
    }

    if (input.action === "SELL") {
      if (
        targets.some((price) => price >= entry) ||
        targets.some((price, index) =>
          index > 0 ? price >= targets[index - 1] : false
        )
      ) {
        errors.targetPrices =
          "SELL targets must be below entry and decrease in order.";
      }
    }
  }

  return errors;
}

async function saveDraft(input: SignalDraftInput) {
  const { supabase } = await requireAdminPermission("signals", "manage");

  const fieldErrors = validate(input);

  if (Object.keys(fieldErrors).length > 0) {
    return {
      error: "Please correct the highlighted fields.",
      fieldErrors,
    };
  }

  const { data, error } = await supabase.rpc("save_signal_draft", {
    p_signal_id: input.id,
    p_signal_code: input.signalCode.trim(),
    p_market: input.market,
    p_pair: input.pair.trim(),
    p_action: input.action,
    p_entry_price: Number(input.entryPrice),
    p_stop_loss: Number(input.stopLoss),
    p_target_prices: input.targetPrices.map(Number),
    p_analysis: input.analysis,
    p_entry_note: input.entryNote,
  });

  if (error || !data) {
    return {
      error: error?.message ?? "The draft could not be saved.",
    };
  }

  revalidatePath("/admin/signals");

  return { id: data as string };
}

export async function saveSignalDraft(
  input: SignalDraftInput
): Promise<SignalActionResult> {
  try {
    return await saveDraft(input);
  } catch {
    return {
      error: "Could not save. Check your connection and try again.",
    };
  }
}

export async function publishSignal(
  input: SignalDraftInput
): Promise<SignalActionResult> {
  try {
    const result = await saveDraft(input);

    if (result.error || !result.id) {
      return result;
    }

    const { supabase } = await requireAdminPermission("signals", "manage");

    const { error } = await supabase.rpc("publish_signal", {
      p_signal_id: result.id,
    });

    if (error) {
      return {
        id: result.id,
        error: `Draft saved, but publishing failed: ${error.message}`,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/signals");

    return { id: result.id };
  } catch {
    return {
      error: "Could not publish. Check your connection and try again.",
    };
  }
}


export type EditSignalInput = {
  id: string;
  signalCode: string;
  market: string;
  pair: string;
  action: string;
  entryPrice: string;
  stopLoss: string;
  targetPrices: string[];
  analysis: string;
  entryNote: string;
};

export async function updateSignal(
  input: EditSignalInput
): Promise<{ success?: boolean; error?: string }> {
  try {
    const { supabase } = await requireAdminPermission("signals", "manage");

    if (!input.id?.trim()) {
      return { error: "Signal ID is required." };
    }

    const { error } = await supabase.rpc("update_signal", {
      p_signal_id: input.id,
      p_signal_code: input.signalCode.trim(),
      p_market: input.market,
      p_pair: input.pair.trim(),
      p_action: input.action,
      p_entry_price: Number(input.entryPrice),
      p_stop_loss: Number(input.stopLoss),
      p_target_prices: input.targetPrices.map(Number),
      p_analysis: input.analysis,
      p_entry_note: input.entryNote,
    });

    if (error) {
      return { error: error.message };
    }

    revalidatePath("/admin/signals");
    revalidatePath(`/admin/signals/${input.id}`);

    return { success: true };
  } catch {
    return { error: "Could not update signal. Please try again." };
  }
}

