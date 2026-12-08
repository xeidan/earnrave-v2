import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireActiveAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/admin/login");
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc(
    "is_earnrave_admin_user"
  );

  if (adminError || isAdmin !== true) {
    redirect("/admin/login?error=unauthorized");
  }

  return { supabase, user };
}

// Keep this restricted to Super Admin operations.
export async function requireAdmin() {
  const { supabase, user } = await requireActiveAdmin();

  const { data: isSuperAdmin, error } = await supabase.rpc(
    "is_earnrave_admin"
  );

  if (error || isSuperAdmin !== true) {
    redirect("/admin?error=unauthorized");
  }

  return { supabase, user };
}

export async function requireAdminPermission(
  product: string,
  accessLevel: "read" | "manage" = "read"
) {
  const { supabase, user } = await requireActiveAdmin();

  const { data: allowed, error } = await supabase.rpc(
    "has_admin_permission",
    {
      p_product: product,
      p_access_level: accessLevel,
    }
  );

  if (error || allowed !== true) {
    redirect("/admin?error=unauthorized");
  }

  return { supabase, user };
}
