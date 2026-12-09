import { redirect } from "next/navigation";
import { requireActiveAdmin } from "@/lib/supabase/require-admin";
import AdminShell from "./admin-shell";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { supabase, user } = await requireActiveAdmin();

  const [
    { data: isSuperAdmin, error: superAdminError },
    { data: canReadSignals, error: signalsError },
  ] = await Promise.all([
    supabase.rpc("is_earnrave_admin"),
    supabase.rpc("has_admin_permission", {
      p_product: "signals",
      p_access_level: "read",
    }),
  ]);

  if (superAdminError || signalsError) {
    redirect("/admin/login?error=authorization-check-failed");
  }

  return (
    <AdminShell
      email={user.email ?? "Administrator"}
      canReadSignals={canReadSignals === true}
      isSuperAdmin={isSuperAdmin === true}
    >
      {children}
    </AdminShell>
  );
}
