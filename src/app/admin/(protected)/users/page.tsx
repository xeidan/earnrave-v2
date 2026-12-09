import { requireAdmin } from "@/lib/supabase/require-admin";
import {
  inviteAdmin,
  updateAdminRole,
  setAdminPermission,
  revokeAdminPermission,
  setAdminStatus,
} from "./actions";

const PRODUCTS = [
  "users", "journal", "signals", "analytics", "learning",
  "tools", "funding", "billing", "support", "audit", "settings",
];

type AdminPermission = {
  product: string;
  access_level: "read" | "manage";
};

type AdminUser = {
  user_id: string;
  email: string | null;
  role: string;
  is_active: boolean;
  created_at: string;
  permissions: AdminPermission[] | null;
};

export default async function AdminUsersPage() {
  const { supabase } = await requireAdmin();

  const { data, error } = await supabase.rpc("get_admin_users");
  const admins = (Array.isArray(data) ? data : []) as AdminUser[];

  return (
    <div className="mx-auto max-w-[1500px] space-y-8 px-5 py-8 sm:px-8 lg:px-10">
      <header>
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#00D2B1]">
          ACCESS CONTROL
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
          User Management
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          Invite administrators and manage their roles and product access.
        </p>
      </header>

      <section className="rounded-xl border border-white/[0.07] bg-[#0C0F0F] p-5">
        <h2 className="text-sm font-semibold text-white">Invite administrator</h2>
        <p className="mt-1 text-xs text-neutral-500">
          An invitation email will be sent through Supabase Auth.
        </p>

        <form action={inviteAdmin} className="mt-5 grid gap-3 sm:grid-cols-[1fr_180px_auto]">
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            placeholder="Email address"
            className="min-w-0 rounded-lg border border-white/10 bg-[#080A0A] px-3 py-3 text-sm text-white outline-none focus:border-[#00D2B1]/50"
          />
          <select
            name="role"
            required
            defaultValue="admin"
            className="rounded-lg border border-white/10 bg-[#080A0A] px-3 py-3 text-sm text-white outline-none"
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <button
            type="submit"
            className="rounded-lg bg-[#00D2B1] px-5 py-3 text-sm font-semibold text-black hover:brightness-110"
          >
            Send invitation
          </button>
        </form>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">Administrators</h2>
            <p className="mt-1 text-xs text-neutral-500">
              {admins.length} registered administrator{admins.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        {error ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-sm text-red-300">
            Could not load administrators. Check the database function and permissions.
          </div>
        ) : admins.length === 0 ? (
          <div className="rounded-xl border border-white/[0.07] bg-[#0C0F0F] p-8 text-center text-sm text-neutral-500">
            No administrators found.
          </div>
        ) : (
          <div className="space-y-4">
            {admins.map((admin) => {
              const permissions = admin.permissions ?? [];
              const isSuperAdmin = admin.role === "super_admin";

              return (
                <article
                  key={admin.user_id}
                  className="rounded-xl border border-white/[0.07] bg-[#0C0F0F] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {admin.email ?? "Email unavailable"}
                      </p>
                      <p className="mt-1 text-[11px] text-neutral-500">
                        {admin.user_id}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-neutral-300">
                          {admin.role.replace("_", " ")}
                        </span>
                        <span className={`rounded-full border px-2.5 py-1 text-[10px] ${
                          admin.is_active
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-red-500/20 bg-red-500/10 text-red-400"
                        }`}>
                          {admin.is_active ? "Active" : "Suspended"}
                        </span>
                      </div>
                    </div>

                    {!isSuperAdmin && (
                      <div className="flex flex-wrap gap-2">
                        <form action={updateAdminRole} className="flex gap-2">
                          <input type="hidden" name="user_id" value={admin.user_id} />
                          <select
                            name="role"
                            defaultValue={admin.role}
                            className="rounded-lg border border-white/10 bg-[#080A0A] px-2 py-2 text-xs text-white"
                          >
                            <option value="admin">Admin</option>
                            <option value="viewer">Viewer</option>
                          </select>
                          <button className="rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-300 hover:bg-white/5">
                            Update role
                          </button>
                        </form>

                        <form action={setAdminStatus}>
                          <input type="hidden" name="user_id" value={admin.user_id} />
                          <input
                            type="hidden"
                            name="is_active"
                            value={admin.is_active ? "false" : "true"}
                          />
                          <button className="rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-300 hover:bg-white/5">
                            {admin.is_active ? "Suspend" : "Reactivate"}
                          </button>
                        </form>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <h3 className="text-xs font-semibold text-white">Product permissions</h3>

                    {isSuperAdmin ? (
                      <p className="mt-2 text-xs text-neutral-500">
                        Super Admin has full access to every product.
                      </p>
                    ) : (
                      <>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {permissions.map((permission) => (
                            <form
                              key={permission.product}
                              action={revokeAdminPermission}
                              className="flex items-center gap-2 rounded-lg border border-white/[0.08] px-3 py-2"
                            >
                              <input type="hidden" name="user_id" value={admin.user_id} />
                              <input type="hidden" name="product" value={permission.product} />
                              <span className="text-xs text-neutral-300">
                                {permission.product}
                              </span>
                              <span className="text-[10px] text-[#00D2B1]">
                                {permission.access_level}
                              </span>
                              <button
                                aria-label={`Revoke ${permission.product} access`}
                                className="text-xs text-red-400 hover:text-red-300"
                              >
                                Revoke
                              </button>
                            </form>
                          ))}
                          {permissions.length === 0 && (
                            <p className="text-xs text-neutral-500">No product access assigned.</p>
                          )}
                        </div>

                        <form action={setAdminPermission} className="mt-4 flex flex-wrap gap-2">
                          <input type="hidden" name="user_id" value={admin.user_id} />
                          <select
                            name="product"
                            required
                            className="rounded-lg border border-white/10 bg-[#080A0A] px-3 py-2 text-xs text-white"
                          >
                            {PRODUCTS.map((product) => (
                              <option key={product} value={product}>{product}</option>
                            ))}
                          </select>
                          <select
                            name="access_level"
                            required
                            className="rounded-lg border border-white/10 bg-[#080A0A] px-3 py-2 text-xs text-white"
                          >
                            <option value="read">Read</option>
                            {admin.role === "admin" && (
                              <option value="manage">Manage</option>
                            )}
                          </select>
                          <button className="rounded-lg bg-[#00D2B1]/10 px-4 py-2 text-xs font-medium text-[#00D2B1] hover:bg-[#00D2B1]/20">
                            Save permission
                          </button>
                        </form>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
