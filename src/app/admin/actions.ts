
"use server";

import { redirect } from "next/navigation";
import { requireActiveAdmin } from "@/lib/supabase/require-admin";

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
