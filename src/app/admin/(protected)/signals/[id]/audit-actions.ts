
"use server";

import { requireAdminPermission } from "@/lib/supabase/require-admin";

export type AuditLog = {
  id: string;
  admin_id: string | null;
  admin_email: string | null;
  event_type: string;
  entity_type: string;
  entity_id: string | null;
  details: {
    old?: Record<string, unknown> | null;
    new?: Record<string, unknown> | null;
  } | null;
  created_at: string;
  total_count: number;
};

export async function loadSignalAuditPage(
  signalId: string,
  page: number,
  eventType: string
) {
  const { supabase } = await requireAdminPermission("signals", "read");

  const { data, error } = await supabase.rpc(
    "get_signal_audit_logs_page",
    {
      p_signal_id: signalId,
      p_page: page,
      p_page_size: 10,
      p_event_type: eventType,
    }
  );

  if (error) {
    return {
      data: [] as AuditLog[],
      totalCount: 0,
      error: error.message,
    };
  }

  const rows = (data ?? []) as AuditLog[];

  return {
    data: rows,
    totalCount: rows[0]?.total_count ?? 0,
    error: null,
  };
}
