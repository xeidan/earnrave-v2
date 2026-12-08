import { requireActiveAdmin } from "@/lib/supabase/require-admin";
import AdminShell from "./admin-shell";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { supabase, user } = await requireActiveAdmin();

  const { data: canReadSignals } = await supabase.rpc(
    "has_admin_permission",
    {
      p_product: "signals",
      p_access_level: "read",
    }
  );

  return (
    <AdminShell
      email={user.email ?? "Administrator"}
      canReadSignals={canReadSignals === true}
    >
      {children}
    </AdminShell>
  );
}
