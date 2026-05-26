"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, formatRupiah, getStoredUser, getToken, Transaction } from "../../_lib/api";
import { DashboardTopBar } from "../../_components/dashboard/dashboard-top-bar";

export default function DashboardTransactionsPage() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const user = getStoredUser();
    if (!getToken() || user?.role !== "ADMIN") {
      router.replace("/login");
      return;
    }
    api<Transaction[]>("/transactions", { auth: true })
      .then(setTransactions)
      .catch(() => setTransactions([]))
      .finally(() => setLoading(false));
  }, [router]);

  const revenue = transactions
    .filter((item) => item.paymentStatus === "PAID")
    .reduce((sum, item) => sum + Number(item.totalPrice), 0);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTransactions = transactions.filter((transaction) =>
    [
      transaction.invoiceNumber,
      transaction.user?.fullName ?? "",
      transaction.user?.email ?? "",
      transaction.items?.[0]?.event.title ?? "",
      transaction.paymentStatus,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <DashboardTopBar
        searchPlaceholder="Search transactions..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        title="Transactions"
      />
      <main className="px-4 py-6 sm:px-6 sm:py-8 lg:px-12 lg:py-12">
        <section className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Stat label="Total Revenue" value={formatRupiah(revenue)} />
          <Stat label="Transactions" value={transactions.length.toString()} />
          <Stat label="Pending" value={transactions.filter((item) => item.paymentStatus === "PENDING").length.toString()} />
        </section>

        <section className="overflow-hidden rounded-xl border border-outline-variant/10 bg-surface-container-lowest shadow-sm">
          <div className="bg-surface-container-low/50 p-8">
            <h4 className="text-lg font-bold tracking-tight">Recent Transactions</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant/10 bg-surface-container-low/30">
                  {["Invoice", "User", "Event", "Amount", "Status"].map((heading) => (
                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500" key={heading}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {loading ? (
                  <tr><td className="px-8 py-6 font-bold text-outline" colSpan={5}>Loading transactions...</td></tr>
                ) : filteredTransactions.length === 0 ? (
                  <tr><td className="px-8 py-6 font-bold text-outline" colSpan={5}>No transactions found.</td></tr>
                ) : filteredTransactions.map((transaction) => (
                  <tr className="transition-colors hover:bg-surface-container-low/20" key={transaction.id}>
                    <td className="px-8 py-5 font-mono text-xs text-slate-500">{transaction.invoiceNumber}</td>
                    <td className="px-8 py-5 text-sm font-semibold">{transaction.user?.fullName ?? "-"}</td>
                    <td className="px-8 py-5 text-sm">{transaction.items?.[0]?.event.title ?? "-"}</td>
                    <td className="px-8 py-5 text-sm font-bold">{formatRupiah(transaction.totalPrice)}</td>
                    <td className="px-8 py-5"><Status status={transaction.paymentStatus} /></td>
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-6 shadow-sm">
      <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
      <h3 className="text-3xl font-black tracking-tight text-on-surface">{value}</h3>
    </div>
  );
}

function Status({ status }: { status: string }) {
  const color = status === "PAID" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700";
  return <span className={`rounded-full px-3 py-1 text-[10px] font-black ${color}`}>{status}</span>;
}
