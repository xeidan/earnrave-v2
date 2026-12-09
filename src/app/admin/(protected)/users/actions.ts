"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase/require-admin";
import { createServiceRoleClient } from "@/lib/supabase/admin";

const PRODUCTS = [
  "users", "journal", "signals", "analytics", "learning",
  "tools", "funding", "billing", "support", "audit", "settings",
];

function getUserId(formData: FormData) {
  const id = String(formData.get("user_id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    redirect("/admin/users?error=invalid-user");
  }
  return id;
}

export async function inviteAdmin(formData: FormData) {
  const { supabase } = await requireAdmin();

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const role = String(formData.get("role") ?? "");

  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    redirect("/admin/users?error=invalid-email");
  }

  if (role !== "admin" && role !== "viewer") {
    redirect("/admin/users?error=invalid-role");
  }

  const adminClient = createServiceRoleClient();
  const { data, error } = await adminClient.auth.admin.inviteUserByEmail(email);

  if (error || !data.user) {
    console.error("Admin invitation failed:", error?.message);
    redirect("/admin/users?error=invitation-failed");
  }

  const { error: registrationError } = await supabase.rpc(
    "create_admin_record",
    { p_user_id: data.user.id, p_role: role }
  );

  if (registrationError) {
    const { error: rollbackError } =
      await adminClient.auth.admin.deleteUser(data.user.id);

    if (rollbackError) {
      console.error("Admin registration rollback failed:", rollbackError.message);
      redirect("/admin/users?error=registration-rollback-failed");
    }

    console.error("Admin registration failed:", registrationError.message);
    redirect("/admin/users?error=registration-failed");
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin");
  redirect("/admin/users?success=invited");
}

export async function updateAdminRole(formData: FormData) {
  const { supabase } = await requireAdmin();
  const userId = getUserId(formData);
  const role = String(formData.get("role") ?? "");

  if (role !== "admin" && role !== "viewer") {
    redirect("/admin/users?error=invalid-role");
  }

  const { error } = await supabase.rpc("update_admin_role", {
    p_user_id: userId,
    p_role: role,
  });

  if (error) {
    console.error("Admin role update failed:", error.message);
    redirect("/admin/users?error=role-update-failed");
  }

  revalidatePath("/admin/users");
  redirect("/admin/users?success=role-updated");
}

export async function setAdminPermission(formData: FormData) {
  const { supabase } = await requireAdmin();
  const userId = getUserId(formData);
  const product = String(formData.get("product") ?? "");
  const accessLevel = String(formData.get("access_level") ?? "");

  if (!PRODUCTS.includes(product)) {
    redirect("/admin/users?error=invalid-product");
  }

  if (accessLevel !== "read" && accessLevel !== "manage") {
    redirect("/admin/users?error=invalid-access-level");
  }

  const { error } = await supabase.rpc("set_admin_product_permission", {
    p_user_id: userId,
    p_product: product,
    p_access_level: accessLevel,
  });

  if (error) {
    console.error("Permission update failed:", error.message);
    redirect("/admin/users?error=permission-update-failed");
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin");
  redirect("/admin/users?success=permission-updated");
}

export async function revokeAdminPermission(formData: FormData) {
  const { supabase } = await requireAdmin();
  const userId = getUserId(formData);
  const product = String(formData.get("product") ?? "");

  if (!PRODUCTS.includes(product)) {
    redirect("/admin/users?error=invalid-product");
  }

  const { error } = await supabase.rpc("set_admin_product_permission", {
    p_user_id: userId,
    p_product: product,
    p_access_level: null,
  });

  if (error) {
    console.error("Permission revocation failed:", error.message);
    redirect("/admin/users?error=permission-revoke-failed");
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin");
  redirect("/admin/users?success=permission-revoked");
}

export async function setAdminStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const userId = getUserId(formData);
  const active = String(formData.get("is_active") ?? "");

  if (active !== "true" && active !== "false") {
    redirect("/admin/users?error=invalid-status");
  }

  const { error } = await supabase.rpc("set_admin_active_status", {
    p_user_id: userId,
    p_is_active: active === "true",
  });

  if (error) {
    console.error("Admin status update failed:", error.message);
    redirect("/admin/users?error=status-update-failed");
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin");
  redirect("/admin/users?success=status-updated");
}
