"use client";

import { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  api,
  Category,
  EventItem,
  formatRupiah,
  getStoredUser,
  getToken,
} from "../../_lib/api";
import { DashboardTopBar } from "../../_components/dashboard/dashboard-top-bar";
import { MaterialIcon } from "../../_components/home/material-icon";

type EventsResponse = {
  items: EventItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
};

export default function DashboardEventsPage() {
  const router = useRouter();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [editError, setEditError] = useState("");
  const [editLoading, setEditLoading] = useState(false);
  const [deletingEventId, setDeletingEventId] = useState<string | null>(null);

  useEffect(() => {
    const user = getStoredUser();
    if (!getToken() || user?.role !== "ADMIN") {
      router.replace("/login");
      return;
    }

    api<EventsResponse>("/events/admin/all?limit=100", { auth: true })
      .then((data) => setEvents(data.items))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load events"),
      )
      .finally(() => setLoading(false));
    api<Category[]>("/categories")
      .then(setCategories)
      .catch(() => setCategories([]));
  }, [router]);

  async function handleEditSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingEvent) return;

    setEditError("");
    setEditLoading(true);
    const form = new FormData(event.currentTarget);

    try {
      const updatedEvent = await api<EventItem>(`/events/${editingEvent.id}`, {
        method: "PATCH",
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

      setEvents((currentEvents) =>
        currentEvents.map((item) =>
          item.id === updatedEvent.id ? updatedEvent : item,
        ),
      );
      setEditingEvent(null);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : "Failed to update event");
    } finally {
      setEditLoading(false);
    }
  }

  async function handleDelete(event: EventItem) {
    const confirmed = window.confirm(
      `Delete "${event.title}" from event list? This will hide it from catalog.`,
    );
    if (!confirmed) return;

    setDeletingEventId(event.id);
    setError("");

    try {
      await api<EventItem>(`/events/${event.id}`, {
        method: "DELETE",
        auth: true,
      });
      setEvents((currentEvents) =>
        currentEvents.filter((item) => item.id !== event.id),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete event");
    } finally {
      setDeletingEventId(null);
    }
  }

  const publishedCount = events.filter(
    (event) => event.status === "PUBLISHED",
  ).length;
  const draftCount = events.filter((event) => event.status === "DRAFT").length;
  const closedCount = events.filter((event) => event.status === "CLOSED").length;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEvents = events.filter((event) =>
    [
      event.title,
      event.slug,
      event.category.name,
      event.status,
      event.location ?? "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <DashboardTopBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search events..."
        title="Event Management"
      />
      <main className="px-4 py-6 sm:px-6 sm:py-8 lg:px-12 lg:py-12">
        <section className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.75rem] font-black uppercase text-primary-container">
              Database Events
            </p>
            <h2 className="mt-2 text-3xl font-black text-on-surface sm:text-4xl">
              Event List
            </h2>
          </div>
          <Link
            className="signature-gradient rounded-full px-6 py-3 text-sm font-black text-white shadow-lg shadow-primary-container/20"
            href="/dashboard/add-event"
          >
            Add Event
          </Link>
        </section>

        <section className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-4">
          <Stat label="Total Events" value={events.length.toString()} />
          <Stat label="Published" value={publishedCount.toString()} />
          <Stat label="Draft" value={draftCount.toString()} />
          <Stat label="Closed" value={closedCount.toString()} />
        </section>

        <section className="overflow-hidden rounded-xl border border-outline-variant/10 bg-surface-container-lowest shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant/10 bg-surface-container-low/50">
                  {[
                    "Event",
                    "Category",
                    "Date",
                    "Price",
                    "Seats",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <th
                      className="px-6 py-4 text-[10px] font-black uppercase text-slate-500"
                      key={heading}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {loading ? (
                  <tr>
                    <td className="px-6 py-6 font-bold text-outline" colSpan={7}>
                      Loading events...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td className="px-6 py-6 font-bold text-error" colSpan={7}>
                      {error}
                    </td>
                  </tr>
                ) : filteredEvents.length === 0 ? (
                  <tr>
                    <td className="px-6 py-6 font-bold text-outline" colSpan={7}>
                      No events found.
                    </td>
                  </tr>
                ) : (
                  filteredEvents.map((event) => (
                    <tr
                      className="transition-colors hover:bg-surface-container-low/30"
                      key={event.id}
                    >
                      <td className="px-6 py-5">
                        <div className="flex min-w-64 items-center gap-4">
                          <div className="relative h-14 w-20 overflow-hidden rounded-lg">
                            <Image
                              alt={event.title}
                              className="object-cover"
                              fill
                              src={event.thumbnail}
                            />
                          </div>
                          <div>
                            <p className="font-bold text-on-surface">
                              {event.title}
                            </p>
                            <p className="text-xs text-outline">{event.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-sm font-semibold">
                        {event.category.name}
                      </td>
                      <td className="px-6 py-5 text-sm text-on-surface-variant">
                        {new Date(event.eventDate).toLocaleDateString("id-ID")}
                      </td>
                      <td className="px-6 py-5 text-sm font-bold">
                        {formatRupiah(event.price)}
                      </td>
                      <td className="px-6 py-5 text-sm font-semibold">
                        {event.bookedSeats}/{event.capacity}
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={event.status} />
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <Link
                            aria-label={`View ${event.title}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant transition hover:bg-surface-container-highest hover:text-primary"
                            href={`/events/${event.slug}`}
                          >
                            <MaterialIcon className="text-lg">visibility</MaterialIcon>
                          </Link>
                          <button
                            aria-label={`Edit ${event.title}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-container/15 text-primary transition hover:bg-primary-container hover:text-on-primary-container"
                            onClick={() => {
                              setEditError("");
                              setEditingEvent(event);
                            }}
                            type="button"
                          >
                            <MaterialIcon className="text-lg">edit</MaterialIcon>
                          </button>
                          <button
                            aria-label={`Delete ${event.title}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-error-container text-error transition hover:bg-error hover:text-white disabled:opacity-60"
                            disabled={deletingEventId === event.id}
                            onClick={() => handleDelete(event)}
                            type="button"
                          >
                            <MaterialIcon className="text-lg">delete</MaterialIcon>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      {editingEvent ? (
        <EditEventModal
          categories={categories}
          editError={editError}
          editLoading={editLoading}
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onSubmit={handleEditSubmit}
        />
      ) : null}
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-6 shadow-sm">
      <p className="text-[10px] font-black uppercase text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-3xl font-black text-on-surface">{value}</p>
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border-none bg-surface-container-high px-4 py-3 text-sm text-on-surface transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container";

function EditEventModal({
  categories,
  editError,
  editLoading,
  event,
  onClose,
  onSubmit,
}: {
  categories: Category[];
  editError: string;
  editLoading: boolean;
  event: EventItem;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const eventDate = new Date(event.eventDate).toISOString().slice(0, 10);

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/50 px-4 py-6">
      <div className="mx-auto max-w-4xl rounded-xl bg-surface p-5 shadow-2xl sm:p-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <p className="text-[0.75rem] font-black uppercase text-primary">
              Edit Event
            </p>
            <h3 className="mt-2 text-2xl font-black text-on-surface sm:text-3xl">
              {event.title}
            </h3>
          </div>
          <button
            className="rounded-full bg-surface-container-high px-5 py-2 text-sm font-black text-on-surface-variant"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>

        <form className="space-y-6" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field defaultValue={event.title} label="Event Title" name="title" />
            <div>
              <Label>Category</Label>
              <select
                className={inputClass}
                defaultValue={event.category.id}
                name="categoryId"
                required
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Field
            defaultValue={event.thumbnail}
            label="Thumbnail URL"
            name="thumbnail"
          />

          <div>
            <Label>Description</Label>
            <textarea
              className={inputClass}
              defaultValue={event.description}
              name="description"
              required
              rows={5}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Field
              defaultValue={eventDate}
              label="Event Date"
              name="eventDate"
              type="date"
            />
            <Field
              defaultValue={event.startTime}
              label="Start Time"
              name="startTime"
              type="time"
            />
            <Field
              defaultValue={event.endTime}
              label="End Time"
              name="endTime"
              type="time"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field
              defaultValue={event.location ?? ""}
              label="Location"
              name="location"
              required={false}
            />
            <Field
              defaultValue={event.meetingLink ?? ""}
              label="Meeting Link"
              name="meetingLink"
              required={false}
            />
            <Field
              defaultValue={String(event.capacity)}
              label="Capacity"
              name="capacity"
              type="number"
            />
            <Field
              defaultValue={String(event.price)}
              label="Price"
              name="price"
              type="number"
            />
          </div>

          <div>
            <Label>Status</Label>
            <select className={inputClass} defaultValue={event.status} name="status">
              <option value="DRAFT">DRAFT</option>
              <option value="PUBLISHED">PUBLISHED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>

          {editError ? <p className="font-bold text-error">{editError}</p> : null}

          <div className="flex flex-col-reverse gap-3 border-t border-outline-variant/20 pt-6 sm:flex-row sm:justify-end">
            <button
              className="rounded-full bg-surface-container-high px-6 py-3 text-sm font-black text-on-surface-variant"
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
            <button
              className="signature-gradient rounded-full px-8 py-3 text-sm font-black text-white disabled:opacity-60"
              disabled={editLoading}
              type="submit"
            >
              {editLoading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-2 block text-[0.75rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">
      {children}
    </label>
  );
}

function Field({
  defaultValue,
  label,
  name,
  required = true,
  type = "text",
}: {
  defaultValue: string;
  label: string;
  name: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        className={inputClass}
        defaultValue={defaultValue}
        name={name}
        required={required}
        type={type}
      />
    </div>
  );
}

function StatusBadge({ status }: { status: EventItem["status"] }) {
  const tone =
    status === "PUBLISHED"
      ? "bg-emerald-100 text-emerald-700"
      : status === "DRAFT"
        ? "bg-amber-100 text-amber-700"
        : "bg-slate-200 text-slate-700";

  return (
    <span className={`rounded-full px-3 py-1 text-[10px] font-black ${tone}`}>
      {status}
    </span>
  );
}
