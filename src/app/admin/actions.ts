
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  requireActiveAdmin,
  requireAdminPermission,
} from "@/lib/supabase/require-admin";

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
    if (!input || typeof input !== "object") {
      return { error: "Invalid signal data." };
    }

    const id = String(input.id ?? "").trim();
    const signalCode = String(input.signalCode ?? "").trim();
    const market = String(input.market ?? "");
    const pair = String(input.pair ?? "").trim();
    const action = String(input.action ?? "");

    if (!id) {
      return { error: "Signal ID is required." };
    }

    if (!signalCode || signalCode.length > 50) {
      return { error: "Enter a valid signal code." };
    }

    if (!["Forex", "Crypto", "Gold"].includes(market)) {
      return { error: "Invalid market." };
    }

    if (!pair || pair.length > 50) {
      return { error: "Enter a valid trading pair." };
    }

    if (!["BUY", "SELL"].includes(action)) {
      return { error: "Invalid trade direction." };
    }

    const parsePrice = (value: unknown): number | null => {
      if (
        typeof value !== "string" &&
        typeof value !== "number"
      ) {
        return null;
      }

      if (String(value).trim() === "") {
        return null;
      }

      const parsed = Number(value);

      return Number.isFinite(parsed) && parsed > 0
        ? parsed
        : null;
    };

    const entryPrice = parsePrice(input.entryPrice);
    const stopLoss = parsePrice(input.stopLoss);

    if (entryPrice === null || stopLoss === null) {
      return {
        error: "Entry and stop-loss prices must be positive numbers.",
      };
    }

    if (!Array.isArray(input.targetPrices)) {
      return { error: "Invalid target prices." };
    }

    if (
      input.targetPrices.length < 1 ||
      input.targetPrices.length > 5
    ) {
      return { error: "Add between 1 and 5 targets." };
    }

    const parsedTargets = input.targetPrices.map(parsePrice);

    if (parsedTargets.some((price) => price === null)) {
      return {
        error: "Every target must be a positive number.",
      };
    }

    const targets = parsedTargets as number[];

    if (action === "BUY") {
      if (stopLoss >= entryPrice) {
        return {
          error: "BUY stop loss must be below entry.",
        };
      }

      for (let i = 0; i < targets.length; i++) {
        if (targets[i] <= entryPrice) {
          return {
            error: "BUY targets must be above entry.",
          };
        }

        if (i > 0 && targets[i] <= targets[i - 1]) {
          return {
            error: "BUY targets must increase in order.",
          };
        }
      }
    }

    if (action === "SELL") {
      if (stopLoss <= entryPrice) {
        return {
          error: "SELL stop loss must be above entry.",
        };
      }

      for (let i = 0; i < targets.length; i++) {
        if (targets[i] >= entryPrice) {
          return {
            error: "SELL targets must be below entry.",
          };
        }

        if (i > 0 && targets[i] >= targets[i - 1]) {
          return {
            error: "SELL targets must decrease in order.",
          };
        }
      }
    }

    const analysis = String(input.analysis ?? "");
    const entryNote = String(input.entryNote ?? "");

    if (analysis.length > 10000 || entryNote.length > 5000) {
      return { error: "Signal notes are too long." };
    }

    const { supabase } = await requireAdminPermission(
      "signals",
      "manage"
    );

    const { error } = await supabase.rpc("update_signal", {
      p_signal_id: id,
      p_signal_code: signalCode,
      p_market: market,
      p_pair: pair,
      p_action: action,
      p_entry_price: entryPrice,
      p_stop_loss: stopLoss,
      p_target_prices: targets,
      p_analysis: analysis,
      p_entry_note: entryNote,
    });

    if (error) {
      return { error: error.message };
    }

    revalidatePath("/admin/signals");
    revalidatePath(`/admin/signals/${id}`);

    return { success: true };
  } catch {
    return {
      error: "Could not update signal. Please try again.",
    };
  }
}

export async function adminLogout() {
  const { supabase } = await requireActiveAdmin();

  await supabase.rpc("log_admin_event", {
    p_event_type: "admin_logout",
    p_entity_type: "admin_session",
    p_details: {},
  });

  await supabase.auth.signOut();

  redirect("/admin/login");
}
