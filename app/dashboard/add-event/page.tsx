"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, Category, getStoredUser, getToken } from "../../_lib/api";
import { DashboardTopBar } from "../../_components/dashboard/dashboard-top-bar";

const inputClass =
  "w-full rounded-xl border-none bg-surface-container-high px-6 py-4 text-on-surface transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container";

export default function DashboardAddEventPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = getStoredUser();
    if (!getToken() || user?.role !== "ADMIN") {
      router.replace("/login");
      return;
    }
    api<Category[]>("/categories").then(setCategories).catch(() => setCategories([]));
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      const created = await api<{ slug: string }>("/events", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          title: form.get("title"),
          thumbnail: form.get("thumbnail"),
          description: form.get("description"),
          eventDate: form.get("eventDate"),
          startTime: form.get("startTime"),
          endTime: form.get("endTime"),
          location: form.get("location"),
          meetingLink: form.get("meetingLink"),
          capacity: Number(form.get("capacity")),
          price: Number(form.get("price")),
          status: form.get("status"),
          categoryId: form.get("categoryId"),
        }),
      });
      setSuccess(`Event published: /events/${created.slug}`);
      event.currentTarget.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create event");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <DashboardTopBar searchPlaceholder="Search resources..." />
      <main className="min-h-screen p-4 sm:p-6 lg:p-12">
        <div className="mx-auto max-w-4xl">
          <header className="mb-12">
            <p className="mb-4 text-[0.75rem] font-bold uppercase tracking-widest text-primary-container">
              Event Management
            </p>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-on-surface sm:text-4xl lg:text-[3.5rem]">
              Create New Event
            </h2>
          </header>

          <form className="space-y-8 rounded-xl bg-surface-container-lowest p-5 shadow-sm sm:p-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field name="title" label="Event Title" placeholder="Mastering Public Speaking" />
              <div>
                <Label>Category</Label>
                <select className={inputClass} name="categoryId" required>
                  <option value="">Select category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <Field name="thumbnail" label="Thumbnail URL" placeholder="https://..." />
            <div>
              <Label>Description</Label>
              <textarea className={inputClass} name="description" placeholder="Describe this event..." required rows={5} />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Field name="eventDate" label="Event Date" type="date" />
              <Field name="startTime" label="Start Time" type="time" />
              <Field name="endTime" label="End Time" type="time" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field name="location" label="Location" placeholder="Online / address" />
              <Field name="meetingLink" label="Meeting Link" placeholder="https://meet..." required={false} />
              <Field name="capacity" label="Capacity" placeholder="100" type="number" />
              <Field name="price" label="Price" placeholder="149250" type="number" />
            </div>
            <div>
              <Label>Status</Label>
              <select className={inputClass} defaultValue="PUBLISHED" name="status">
                <option value="DRAFT">DRAFT</option>
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </div>
            {error ? <p className="font-bold text-error">{error}</p> : null}
            {success ? <p className="font-bold text-emerald-600">{success}</p> : null}
            <button className="signature-gradient rounded-full px-10 py-4 font-bold text-white disabled:opacity-60" disabled={loading} type="submit">
              {loading ? "Saving..." : "Save Event"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-3 block text-[0.75rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">{children}</label>;
}

function Field({
  label,
  name,
  placeholder,
  required = true,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input className={inputClass} name={name} placeholder={placeholder} required={required} type={type} />
    </div>
  );
}
