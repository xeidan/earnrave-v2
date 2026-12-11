import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/admin";
import { resend, SIGNAL_EMAIL_FROM } from "@/lib/email/resend";
import { buildSignalEmail } from "@/lib/email/signal-templates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BATCH_SIZE = 20;

type QueueEvent = {
  id: string;
  signal_id: string;
  signal_update_id: string;
  event_type:
    | "published"
    | "edited"
    | "cancelled"
    | "invalidated"
    | "record_result";
};

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");

  if (
    !process.env.CRON_SECRET ||
    authHeader !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceRoleClient();

  let queueId: string | null = null;

  try {
    // Claim one queued signal event.
    const { data: claimedQueue, error: claimError } = await supabase.rpc(
      "claim_signal_notification"
    );

    if (claimError) throw claimError;

    if (!claimedQueue) {
      return NextResponse.json({
        success: true,
        message: "No pending notification events.",
      });
    }

    queueId = claimedQueue as string;

    // Load the queue event.
    const { data: queue, error: queueError } = await supabase
      .from("signal_notification_queue")
      .select("id, signal_id, signal_update_id, event_type")
      .eq("id", queueId)
      .single();

    if (queueError || !queue) {
      throw queueError || new Error("Queue event not found.");
    }

    const event = queue as QueueEvent;

    // Load the current signal.
    const { data: signal, error: signalError } = await supabase
      .from("signals")
      .select(
        "signal_code, pair, market, action, entry_price, stop_loss, status"
      )
      .eq("id", event.signal_id)
      .single();

    if (signalError || !signal) {
      throw signalError || new Error("Signal not found.");
    }

    // Load the event history.
    const { data: update, error: updateError } = await supabase
      .from("signal_updates")
      .select("old_values, new_values, note")
      .eq("id", event.signal_update_id)
      .single();

    if (updateError || !update) {
      throw updateError || new Error("Signal event details not found.");
    }

    // Load current targets.
    const { data: targets, error: targetsError } = await supabase
      .from("signal_targets")
      .select("target_number, target_price")
      .eq("signal_id", event.signal_id)
      .order("target_number", { ascending: true });

    if (targetsError) throw targetsError;

    // Load the recorded result when the signal was closed.
    let result: {
      outcome: string | null;
      final_r: number | null;
      realised_pnl: number | null;
      notes: string | null;
    } | null = null;

    if (event.event_type === "record_result") {
      const { data, error } = await supabase
        .from("signal_results")
        .select("outcome, final_r, realised_pnl, notes")
        .eq("signal_id", event.signal_id)
        .order("closed_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      result = data;
    }

    // Build the email using the existing templates.
    const email = buildSignalEmail({
      event_type: event.event_type,
      signal: {
        signal_code: signal.signal_code,
        pair: signal.pair,
        market: signal.market,
        action: signal.action,
        entry_price: signal.entry_price,
        stop_loss: signal.stop_loss,
        status: signal.status,
        targets: targets ?? [],
      },
      old_values: update.old_values,
      new_values: update.new_values,
      note: update.note,
      outcome: result?.outcome,
      final_r: result?.final_r,
      realised_pnl: result?.realised_pnl,
      result_notes: result?.notes,
    });

    // Prepare eligible, verified recipients.
    const { error: prepareError } = await supabase.rpc(
      "prepare_signal_notification_deliveries",
      { p_queue_id: queueId }
    );

    if (prepareError) throw prepareError;

    // TEST MODE: send exactly one email to the designated test address.
    if (process.env.SIGNAL_EMAIL_TEST_MODE === "true") {
      const testRecipient = process.env.SIGNAL_EMAIL_TEST_TO;

      if (!testRecipient) {
        throw new Error("SIGNAL_EMAIL_TEST_TO is missing.");
      }

      const { error: sendError } = await resend.emails.send(
        {
          from: SIGNAL_EMAIL_FROM,
          to: testRecipient,
          subject: `[TEST] ${email.subject}`,
          html: email.html,
        },
        {
          idempotencyKey: `signal-test-${queueId}`,
        }
      );

      if (sendError) throw sendError;

      // No normal recipient receives an email in test mode.
      const { error: skipError } = await supabase
        .from("signal_notification_deliveries")
        .update({
          status: "skipped",
          processing_started_at: null,
          last_error: "Skipped: test mode is enabled.",
        })
        .eq("queue_id", queueId)
        .in("status", ["pending", "failed", "processing"]);

      if (skipError) throw skipError;

      const { data: finalStatus, error: finalizeError } =
        await supabase.rpc("finalize_signal_notification", {
          p_queue_id: queueId,
        });

      if (finalizeError) throw finalizeError;

      return NextResponse.json({
        success: true,
        mode: "test",
        queueId,
        sentTo: testRecipient,
        subject: email.subject,
        queueStatus: finalStatus,
      });
    }

    // LIVE MODE: process a limited batch of individual recipients.
    let processed = 0;

    while (processed < BATCH_SIZE) {
      const { data, error: deliveryClaimError } = await supabase.rpc(
        "claim_signal_notification_delivery",
        { p_queue_id: queueId }
      );

      if (deliveryClaimError) throw deliveryClaimError;

      const delivery = Array.isArray(data) ? data[0] : null;

      if (!delivery) break;

      try {
        // Recheck the user's current email preference before sending.
        const { data: preference, error: preferenceError } =
          await supabase
            .from("user_notification_preferences")
            .select("signal_email_enabled")
            .eq("user_id", delivery.user_id)
            .maybeSingle();

        if (preferenceError) throw preferenceError;

        if (preference?.signal_email_enabled === false) {
          const { error } = await supabase
            .from("signal_notification_deliveries")
            .update({
              status: "skipped",
              processing_started_at: null,
              last_error: "User has disabled signal email alerts.",
            })
            .eq("id", delivery.delivery_id);

          if (error) throw error;

          processed++;
          continue;
        }

        const { error: sendError } = await resend.emails.send(
          {
            from: SIGNAL_EMAIL_FROM,
            to: delivery.recipient_email,
            subject: email.subject,
            html: email.html,
          },
          {
            idempotencyKey: `signal-delivery-${delivery.delivery_id}`,
          }
        );

        if (sendError) throw sendError;

        const { error: completeError } = await supabase.rpc(
          "complete_signal_notification_delivery",
          { p_delivery_id: delivery.delivery_id }
        );

        if (completeError) throw completeError;
      } catch (error) {
        const { error: failError } = await supabase.rpc(
          "fail_signal_notification_delivery",
          {
            p_delivery_id: delivery.delivery_id,
            p_error: errorMessage(error),
          }
        );

        if (failError) {
          console.error("Could not record delivery failure:", failError);
        }
      }

      processed++;
    }

    // Finalize or return unfinished work to the queue.
    const { data: finalStatus, error: finalizeError } =
      await supabase.rpc("finalize_signal_notification", {
        p_queue_id: queueId,
      });

    if (finalizeError) throw finalizeError;

    if (finalStatus === "processing") {
      const { error: resetError } = await supabase
        .from("signal_notification_queue")
        .update({
          status: "pending",
          processing_started_at: null,
        })
        .eq("id", queueId);

      if (resetError) throw resetError;
    }

    return NextResponse.json({
      success: true,
      mode: "live",
      queueId,
      processed,
      queueStatus:
        finalStatus === "processing" ? "pending" : finalStatus,
    });
  } catch (error) {
    console.error("Signal notification worker error:", error);

    // Release the event so it can be retried.
    if (queueId) {
      await supabase
        .from("signal_notification_queue")
        .update({
          status: "pending",
          processing_started_at: null,
          last_error: errorMessage(error).slice(0, 2000),
        })
        .eq("id", queueId);
    }

    return NextResponse.json(
      { error: "Notification worker failed." },
      { status: 500 }
    );
  }
}
