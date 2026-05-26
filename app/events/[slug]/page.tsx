"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { api, EventItem, formatRupiah, getToken } from "../../_lib/api";
import { products } from "../../_components/home/data";
import { MaterialIcon } from "../../_components/home/material-icon";

export default function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const fallback = useMemo(() => {
    const product = products.find(
      (item) => item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") === slug,
    );
    if (!product) return null;
    return {
      id: slug,
      title: product.title,
      slug,
      thumbnail: product.image,
      description:
        "Program pilihan Klikanan.dkk untuk belajar, bertemu mentor, dan membangun skill dengan pengalaman booking yang sederhana.",
      eventDate: new Date(Date.now() + 86400000 * 14).toISOString(),
      startTime: "09:00",
      endTime: "11:00",
      location: "Online",
      meetingLink: null,
      capacity: 100,
      bookedSeats: 12,
      price: product.price.replace(/\D/g, "") || 0,
      status: "PUBLISHED" as const,
      category: { id: "fallback", name: product.category, slug: product.category },
    };
  }, [slug]);
  const [event, setEvent] = useState<EventItem | null>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<EventItem>(`/events/${slug}`)
      .then(setEvent)
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, [slug]);

  function handleBooking() {
    if (!getToken()) {
      router.push(`/login?redirect=/checkout/${event?.slug ?? slug}`);
      return;
    }
    router.push(`/checkout/${event?.slug ?? slug}`);
  }

  if (!event && !loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-surface px-6">
        <div className="text-center">
          <h1 className="text-3xl font-black">Event not found</h1>
          <Link className="mt-4 inline-block font-bold text-primary" href="/">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  if (!event) return null;

  const remainingSeats = event.capacity - event.bookedSeats;

  return (
    <main className="min-h-screen bg-surface px-6 py-8 text-on-surface">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 flex items-center justify-between">
          <Link className="text-xl font-black text-primary" href="/">
            KLIKANAN.dkk
          </Link>
          <Link className="text-sm font-bold text-on-surface-variant hover:text-primary" href="/">
            Back to Home
          </Link>
        </header>

        <section className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[0.75rem] font-black uppercase tracking-widest text-primary">
              {event.category.name}
            </p>
            <h1 className="mb-6 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
              {event.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              {event.description}
            </p>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-xl lg:col-span-5">
            <Image alt={event.title} className="object-cover" fill priority src={event.thumbnail} />
          </div>
        </section>

        <section className="my-12 grid grid-cols-1 gap-4 md:grid-cols-4">
          <InfoCard icon="calendar_today" label="Date" value={new Date(event.eventDate).toLocaleDateString("id-ID", { dateStyle: "long" })} />
          <InfoCard icon="schedule" label="Time" value={`${event.startTime} - ${event.endTime}`} />
          <InfoCard icon="location_on" label="Location" value={event.location ?? event.meetingLink ?? "Online"} />
          <InfoCard icon="confirmation_number" label="Seats" value={`${remainingSeats} left`} />
        </section>

        <section className="flex flex-col justify-between gap-6 rounded-xl bg-surface-container-lowest p-8 shadow-sm md:flex-row md:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-outline">Price</p>
            <p className="mt-2 text-3xl font-black text-primary">{formatRupiah(event.price)}</p>
          </div>
          <button
            className="signature-gradient rounded-full px-10 py-4 font-black text-white shadow-xl shadow-primary-container/20 transition active:scale-95"
            onClick={handleBooking}
          >
            Booking Event
          </button>
        </section>
      </div>
    </main>
  );
}

function InfoCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex min-h-40 flex-col justify-between rounded-xl bg-surface-container-low p-6">
      <MaterialIcon className="text-3xl text-primary">{icon}</MaterialIcon>
      <div>
        <p className="text-[0.7rem] font-black uppercase tracking-widest text-outline">{label}</p>
        <p className="mt-1 text-lg font-bold">{value}</p>
      </div>
    </div>
  );
}
