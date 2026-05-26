"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, AuthUser, getStoredUser, getToken } from "../../_lib/api";
import { DashboardTopBar } from "../../_components/dashboard/dashboard-top-bar";

export default function DashboardUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const user = getStoredUser();
    if (!getToken() || user?.role !== "ADMIN") {
      router.replace("/login");
      return;
    }
    api<{ items: AuthUser[] }>("/users?limit=50", { auth: true })
      .then((data) => setUsers(data.items))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, [router]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredUsers = users.filter((user) =>
    [user.fullName, user.email, user.phone ?? "", user.role]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <DashboardTopBar
        searchPlaceholder="Search users by name, email..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        title="User Management"
      />
      <main className="space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-12 lg:py-10">
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Summary label="Total Registrations" value={users.length.toString()} />
          <Summary label="Admin" value={users.filter((user) => user.role === "ADMIN").length.toString()} />
          <Summary label="Regular User" value={users.filter((user) => user.role === "USER").length.toString()} />
        </section>

        <section className="overflow-hidden rounded-xl bg-surface-container-lowest">
          <div className="bg-surface-container-low p-8">
            <h3 className="text-2xl font-black tracking-tight text-on-surface">
              Registered Members
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-surface-container-low/60">
                  {["Name", "Email", "Phone", "Role", "Verified"].map((heading) => (
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-outline" key={heading}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low">
                {loading ? (
                  <tr><td className="px-8 py-6 font-bold text-outline" colSpan={5}>Loading users...</td></tr>
                ) : filteredUsers.length === 0 ? (
                  <tr><td className="px-8 py-6 font-bold text-outline" colSpan={5}>No users found.</td></tr>
                ) : filteredUsers.map((user) => (
                  <tr className="transition-colors hover:bg-surface-container-low/30" key={user.id}>
                    <td className="px-8 py-6 text-sm font-bold">{user.fullName}</td>
                    <td className="px-8 py-6 text-sm text-on-surface-variant">{user.email}</td>
                    <td className="px-8 py-6 text-sm text-on-surface-variant">{user.phone ?? "-"}</td>
                    <td className="px-8 py-6">
                      <span className="rounded-full bg-secondary-container px-3 py-1 text-[10px] font-black text-secondary">{user.role}</span>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold">{user.role === "ADMIN" ? "Yes" : "Yes"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-6 shadow-sm">
      <p className="text-[10px] font-bold uppercase tracking-widest text-outline">{label}</p>
      <p className="mt-2 text-4xl font-black tracking-tight text-on-surface">{value}</p>
    </div>
  );
}
