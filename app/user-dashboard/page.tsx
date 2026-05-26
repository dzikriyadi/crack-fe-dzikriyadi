"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, Booking, clearSession, getStoredUser, getToken } from "../_lib/api";
import { MaterialIcon } from "../_components/home/material-icon";

export default function UserDashboardPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const user = getStoredUser();

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login?redirect=/user-dashboard");
      return;
    }
    api<Booking[]>("/bookings/me", { auth: true })
      .then(setBookings)
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [router]);

  function logout() {
    clearSession();
    router.push("/");
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 flex-col bg-surface-container-low p-8 lg:flex">
        <Link className="mb-10 text-2xl font-black text-primary" href="/">
          KLIKANAN.dkk
        </Link>
        <nav className="flex flex-1 flex-col gap-2">
          <a className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 font-bold text-primary" href="#my-event">
            <MaterialIcon>confirmation_number</MaterialIcon>
            My Event
          </a>
          <Link className="flex items-center gap-3 rounded-xl px-4 py-3 font-bold text-on-surface-variant hover:bg-white" href="/">
            <MaterialIcon>calendar_today</MaterialIcon>
            More Event
          </Link>
        </nav>
        <button className="rounded-full bg-on-surface px-5 py-3 text-sm font-bold text-white" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="px-4 py-6 sm:px-6 sm:py-8 lg:ml-72 lg:px-12">
        <header className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[0.75rem] font-black uppercase tracking-widest text-primary">User Dashboard</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              My Event
            </h1>
            <p className="mt-2 text-on-surface-variant">
              Welcome back, {user?.fullName ?? "Klikanan User"}.
            </p>
          </div>
          <Link className="rounded-full bg-surface-container-high px-6 py-3 text-sm font-black text-primary lg:hidden" href="/">
            More Event
          </Link>
        </header>

        <section id="my-event">
          {loading ? (
            <p className="font-bold text-outline">Loading your tickets...</p>
          ) : bookings.length === 0 ? (
            <div className="rounded-xl bg-surface-container-lowest p-10 text-center">
              <h2 className="text-2xl font-black">No ticket yet</h2>
              <p className="mt-2 text-on-surface-variant">Book an event and your ticket will appear here.</p>
              <Link className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-bold text-white" href="/">
                Browse Events
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              {bookings.map((booking) => (
                <article className="overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm" key={booking.id}>
                  <div className="grid grid-cols-1 md:grid-cols-[220px_1fr]">
                    <div className="relative h-56 md:h-full">
                      <Image alt={booking.event.title} className="object-cover" fill src={booking.event.thumbnail} />
                    </div>
                    <div className="p-6">
                      <div className="mb-4 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-black uppercase tracking-widest text-primary">{booking.event.category.name}</p>
                          <h2 className="mt-1 text-2xl font-black">{booking.event.title}</h2>
                        </div>
                        <span className="rounded-full bg-secondary-container px-3 py-1 text-[10px] font-black text-secondary">
                          {booking.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <TicketMeta label="Booking Code" value={booking.bookingCode} />
                        <TicketMeta label="Qty" value={`${booking.qty} ticket`} />
                        <TicketMeta label="Date" value={new Date(booking.event.eventDate).toLocaleDateString("id-ID")} />
                        <TicketMeta label="Time" value={`${booking.event.startTime} - ${booking.event.endTime}`} />
                      </div>
                      <div className="mt-5 border-t border-outline-variant/20 pt-4">
                        <p className="text-xs font-black uppercase tracking-widest text-outline">Tickets</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {booking.tickets.map((ticket) => (
                            <span className="rounded-lg bg-surface-container-low px-3 py-2 font-mono text-xs" key={ticket.id}>
                              {ticket.qrCode}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function TicketMeta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-widest text-outline">{label}</p>
      <p className="mt-1 font-bold">{value}</p>
    </div>
  );
}
