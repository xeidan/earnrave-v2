
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, requireAdminPermission } from "@/lib/supabase/require-admin";

function getSignalId(formData: FormData): string {
  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    throw new Error("Signal ID is required.");
  }

  return id;
}

export async function invalidateSignal(formData: FormData) {
  const { supabase } = await requireAdminPermission("signals", "manage");

  const id = getSignalId(formData);
  const reason = String(formData.get("reason") ?? "").trim();

  if (reason.length < 10) {
    throw new Error("The reason must contain at least 10 characters.");
  }

  const { error } = await supabase.rpc("invalidate_signal", {
    p_signal_id: id,
    p_reason: reason,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/signals");
  revalidatePath(`/admin/signals/${id}`);

  redirect(`/admin/signals/${id}`);
}

export async function cancelSignal(formData: FormData) {
  const { supabase } = await requireAdminPermission("signals", "manage");

  const id = getSignalId(formData);
  const note = String(formData.get("note") ?? "").trim();

  const { error } = await supabase.rpc("cancel_signal", {
    p_signal_id: id,
    p_note: note || null,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/signals");
  revalidatePath(`/admin/signals/${id}`);

  redirect(`/admin/signals/${id}`);
}

export async function deleteDraft(formData: FormData) {
  const { supabase } = await requireAdminPermission("signals", "manage");

  const id = getSignalId(formData);
  const confirmation = String(
    formData.get("confirmation") ?? ""
  ).trim();

  if (confirmation !== "DELETE") {
    throw new Error("Type DELETE to confirm draft deletion.");
  }

  const { error } = await supabase.rpc("delete_signal_draft", {
    p_signal_id: id,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/signals");

  redirect("/admin/signals");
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

export async function publishDraft(formData: FormData) {
  const { supabase } = await requireAdminPermission("signals", "manage");

  const id = getSignalId(formData);

  const { error } = await supabase.rpc("publish_signal", {
    p_signal_id: id,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/signals");
  revalidatePath(`/admin/signals/${id}`);

  redirect(`/admin/signals/${id}`);
}

export async function recordSignalResult(formData: FormData) {
  const { supabase } = await requireAdminPermission("signals", "manage");

  const id = getSignalId(formData);
  const outcome = String(formData.get("outcome") ?? "").trim();
  const finalRValue = String(formData.get("final_r") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!["win", "loss", "breakeven"].includes(outcome)) {
    throw new Error("Invalid result outcome.");
  }

  const finalR = finalRValue === "" ? null : Number(finalRValue);

  if (
    finalR !== null &&
    (!Number.isFinite(finalR) || Math.abs(finalR) > 1000)
  ) {
    throw new Error("Enter a valid final R value.");
  }

  const { error } = await supabase.rpc("record_signal_result", {
    p_signal_id: id,
    p_outcome: outcome,
    p_final_r: finalR,
    p_notes: notes || null,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/signals");
  revalidatePath(`/admin/signals/${id}`);

  redirect(`/admin/signals/${id}`);
}

export async function deleteOldTestSignals() {
  const { supabase } = await requireAdmin();

  const signalIds = [
    "7f015a57-be2f-4b88-850f-309002ba282c",
    "d5edcd1e-dff3-4b5b-ac78-847b842548bc",
    "a4f08b74-1877-4a96-aea6-cd9222c12f9a",
    "541e25f9-10f1-488a-8119-d19438cf6e3a",
    "710c243b-84a1-43ac-9675-3d1f4a220c39",
  ];

  const { data, error } = await supabase.rpc(
    "super_admin_delete_signals",
    { p_signal_ids: signalIds }
  );

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/signals");
  revalidatePath("/signals");

  return { success: true, deleted: data };
}
