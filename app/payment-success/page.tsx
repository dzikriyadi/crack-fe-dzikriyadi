"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { api, Transaction } from "../_lib/api";
import { MaterialIcon } from "../_components/home/material-icon";

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={null}>
      <PaymentSuccessContent />
    </Suspense>
  );
}

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const transactionId = searchParams.get("transactionId");
  const [transaction, setTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    if (!transactionId) return;
    api<Transaction>(`/transactions/${transactionId}`, { auth: true })
      .then(setTransaction)
      .catch(() => undefined);
  }, [transactionId]);

  const event = transaction?.bookings?.[0]?.event ?? transaction?.items?.[0]?.event;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface p-6 text-on-surface">
      <div className="w-full max-w-2xl">
        <div className="mb-10 flex justify-center">
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-surface-container-lowest shadow-[0_32px_64px_-12px_rgba(0,103,128,0.1)] md:h-44 md:w-44">
            <MaterialIcon className="text-7xl text-primary" filled>
              check_circle
            </MaterialIcon>
          </div>
        </div>
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            Your Payment Successful
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-on-surface-variant">
            Check your user dashboard for digital ticket and receipt details.
          </p>
        </div>
        <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex min-h-40 flex-col justify-between rounded-xl bg-surface-container-low p-8">
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
              Transaction ID
            </span>
            <span className="mt-4 truncate font-mono text-xl text-primary">
              {transaction?.invoiceNumber ?? transactionId ?? "PROCESSING"}
            </span>
          </div>
          <div className="flex min-h-40 flex-col justify-between rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8">
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
              Event Access
            </span>
            <div className="mt-4 flex items-center gap-3">
              {event?.thumbnail ? (
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image alt={event.title} className="object-cover" fill src={event.thumbnail} />
                </div>
              ) : null}
              <span className="font-semibold tracking-tight">{event?.title ?? "Your Event"}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-5">
          <Link className="signature-gradient rounded-full px-12 py-5 text-lg font-black text-on-primary shadow-2xl shadow-primary-container/40" href="/user-dashboard">
            Back to Dashboard
          </Link>
          <Link className="font-bold text-primary hover:underline" href="/">
            Browse More Events
          </Link>
        </div>
      </div>
    </main>
  );
}
