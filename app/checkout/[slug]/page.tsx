"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, AuthUser, EventItem, formatRupiah, getStoredUser, getToken } from "../../_lib/api";
import { MaterialIcon } from "../../_components/home/material-icon";

export default function CheckoutPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace(`/login?redirect=/checkout/${slug}`);
      return;
    }
    setUser(getStoredUser());
    api<EventItem>(`/events/${slug}`).then(setEvent).catch((err) => setError(err.message));
  }, [router, slug]);

  async function completeBooking() {
    if (!event) return;
    setLoading(true);
    setError("");
    try {
      const result = await api<{ transaction: { id: string } }>("/bookings", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ eventId: event.id, qty, paymentMethod: "DUMMY_PAYMENT" }),
      });
      const paid = await api<{ id: string; invoiceNumber: string }>(`/transactions/${result.transaction.id}/success`, {
        method: "POST",
        auth: true,
      });
      router.push(`/payment-success?transactionId=${paid.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  if (!event) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-surface px-6">
        <p className="font-bold text-on-surface-variant">{error || "Loading checkout..."}</p>
      </main>
    );
  }

  const total = Number(event.price) * qty;

  return (
    <main className="min-h-screen bg-surface px-4 py-6 text-on-surface sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-center sm:justify-between">
          <Link className="text-xl font-black text-primary" href="/">
            KLIKANAN.dkk
          </Link>
          <Link className="text-sm font-bold text-on-surface-variant hover:text-primary" href={`/events/${slug}`}>
            Back to Detail
          </Link>
        </header>

        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <p className="mb-4 text-[0.75rem] font-black uppercase tracking-widest text-primary">Confirmed Details</p>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{event.title}</h1>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-5 shadow-sm sm:p-8">
              <h2 className="mb-6 text-2xl font-black">Attendee Information</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <ReadOnlyField label="Full Name" value={user?.fullName ?? ""} />
                <ReadOnlyField label="Email" value={user?.email ?? ""} />
                <ReadOnlyField label="Phone" value={user?.phone ?? "-"} />
                <div>
                  <p className="mb-2 text-[0.75rem] font-black uppercase tracking-widest text-outline">Quantity</p>
                  <div className="flex h-14 items-center gap-4 rounded-xl bg-surface-container-high px-4">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} type="button">
                      <MaterialIcon>remove</MaterialIcon>
                    </button>
                    <span className="min-w-8 text-center text-lg font-black">{qty}</span>
                    <button onClick={() => setQty(Math.min(10, qty + 1))} type="button">
                      <MaterialIcon>add</MaterialIcon>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {error ? <p className="font-bold text-error">{error}</p> : null}
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-8 overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm">
              <div className="relative h-64">
                <Image alt={event.title} className="object-cover" fill src={event.thumbnail} />
              </div>
              <div className="space-y-6 p-8">
                <div>
                  <p className="text-sm text-outline">{event.category.name}</p>
                  <h2 className="mt-1 text-2xl font-black">{event.title}</h2>
                </div>
                <div className="flex justify-between text-sm">
                  <span>{qty}x Ticket</span>
                  <span className="font-bold">{formatRupiah(total)}</span>
                </div>
                <div className="border-t border-outline-variant/20 pt-6">
                  <div className="flex items-end justify-between">
                    <span className="font-bold">Total</span>
                    <span className="text-3xl font-black text-primary">{formatRupiah(total)}</span>
                  </div>
                </div>
                <button
                  className="signature-gradient w-full rounded-full py-4 font-black text-white disabled:opacity-60"
                  disabled={loading}
                  onClick={completeBooking}
                >
                  {loading ? "Processing..." : "Complete Booking"}
                </button>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-2 text-[0.75rem] font-black uppercase tracking-widest text-outline">{label}</p>
      <input className="h-14 w-full rounded-xl border-none bg-surface-container-high px-5 font-semibold" readOnly value={value} />
    </div>
  );
}
