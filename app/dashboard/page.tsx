"use client";

import Image from "next/image";
import { useState } from "react";
import { DashboardTopBar } from "../_components/dashboard/dashboard-top-bar";
import { MaterialIcon } from "../_components/home/material-icon";

const chartBars = ["40%", "65%", "85%", "55%", "45%", "95%", "70%", "30%"];

const activities = [
  {
    icon: "local_activity",
    tone: "signature-gradient text-white",
    text: "New ticket booking for",
    highlight: "Neon Nights Concert",
    time: "2 minutes ago",
  },
  {
    icon: "person_add",
    tone: "bg-secondary-container text-secondary",
    text: "Sarah Jenkins joined as a",
    highlight: "Premium Organizer",
    time: "1 hour ago",
  },
  {
    icon: "report",
    tone: "bg-error-container text-error",
    text: "High traffic alert:",
    highlight: "Event Server 02",
    time: "3 hours ago",
  },
  {
    icon: "edit_square",
    tone: "bg-surface-container-high text-slate-500",
    text: "Updated venue details for",
    highlight: "Tech Summit 2024",
    time: "5 hours ago",
  },
];

export default function DashboardOverviewPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredActivities = activities.filter((activity) =>
    [activity.text, activity.highlight, activity.time]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <DashboardTopBar
        searchPlaceholder="Search activity..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main className="min-h-screen p-4 sm:p-6 lg:p-12">
        <section className="mb-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-on-surface sm:text-4xl lg:text-[3.5rem]">
              Dashboard Overview
            </h2>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-slate-500">
              System performance is optimal. Here&apos;s what&apos;s happening
              across the <span className="font-semibold text-primary">KLIKANAN.dkk</span>{" "}
              ecosystem today.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="col-span-1 flex flex-col justify-between rounded-2xl bg-surface-container-lowest p-6 transition-all duration-500 hover:bg-white sm:p-8 md:col-span-2">
              <div>
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-container/10 text-primary-container">
                    <MaterialIcon className="text-2xl">payments</MaterialIcon>
                  </div>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-green-700">
                    +12.4%
                  </span>
                </div>
                <h3 className="mb-1 text-sm font-medium uppercase tracking-wider text-slate-500">
                  Total Revenue
                </h3>
                <p className="text-4xl font-black tracking-tight text-on-surface">
                  $124,802.00
                </p>
              </div>
              <div className="mt-8 h-12">
                <div className="h-4 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[65%] rounded-full bg-primary-container" />
                </div>
              </div>
            </div>

            <KpiCard
              description="240 joining today"
              icon="group"
              label="Active Users"
              value="12,402"
            />

            <div className="flex flex-col justify-between rounded-2xl bg-on-surface p-6 text-white shadow-2xl shadow-primary/10 sm:p-8">
              <div>
                <div className="signature-gradient mb-6 flex h-12 w-12 items-center justify-center rounded-2xl">
                  <MaterialIcon className="text-2xl text-white">
                    event_available
                  </MaterialIcon>
                </div>
                <h3 className="mb-1 text-sm font-medium text-slate-400">
                  Upcoming Events
                </h3>
                <p className="text-3xl font-bold tracking-tight">842</p>
              </div>
              <div className="mt-4 flex -space-x-3">
                <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzqAownop79aGrwcdutBIqTqUfslFWQtvIO-N6AS_vmHfjLSZEFBexMrdw6GfWrKHszoSKVoQoAsJgOPTQbzoGmAUtFjBn2yKX3euAEe7p-0V9aKQRY3sc-YuER4t9RapNuQtMwSqwEejv4mB8SpX2SeEf6Kk4F20aNcgOMfCdlxO92FhaBuXNa2V5oDbNC0ZIcnE-paDpDr-y-1b4paCQ1LmebrDh1nKzJoiLoSbgvNl9qKIg5QtJpZ5p-7meTqfo5cYis49tGw" />
                <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqUfRHd52F7e0Z4vcDmBQW_mlbIMMEU5NNiNtzpmbmI-i1if9nheMi2k-NpyijhP9-Se9mO_i3wSFvZ3gqfeS-8WDzZ9DtEnNg-9UsztrYLCVVC-SR9EW7g4JDix6QiZOEhxLSOevvVcBIjLb0441__LNc9h6A36FgNKVnl7c-MmgUckiSUVmoOY9uuGR5Bl37FgCK58qJgHMjde2Y4g4Keq5zJTmfCYDuPNl5nJmfQWkoCBOMqNM9Okz7S6mQZZHdi8-AAORxnA" />
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[10px] font-bold ring-2 ring-on-surface">
                  +12
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-3">
          <section className="rounded-2xl bg-surface-container-low p-5 sm:p-8 lg:col-span-2 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:mb-12">
              <div>
                <h4 className="text-2xl font-bold tracking-tight text-on-surface">
                  Booking Trends
                </h4>
                <p className="text-sm text-slate-500">
                  Volume distribution over the last 30 days
                </p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-on-surface shadow-sm">
                  Monthly
                </button>
                <button className="rounded-xl px-4 py-2 text-xs font-bold text-slate-500 transition-colors hover:bg-white/50">
                  Weekly
                </button>
              </div>
            </div>
            <div className="flex h-64 items-end gap-3 px-4 md:gap-6">
              {chartBars.map((height, index) => (
                <div
                  className={`flex-1 cursor-pointer rounded-t-2xl transition-colors ${
                    index === 2 || index === 5
                      ? "bg-primary-container hover:opacity-80"
                      : "bg-surface-container-highest hover:bg-primary-container/20"
                  }`}
                  key={`${height}-${index}`}
                  style={{ height }}
                />
              ))}
            </div>
            <div className="mt-6 flex justify-between px-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </section>

          <section className="rounded-2xl bg-surface-container-lowest p-5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.03)] sm:p-8 lg:p-10">
            <div className="mb-10 flex items-center justify-between">
              <h4 className="text-xl font-bold tracking-tight">
                Recent Activity
              </h4>
              <MaterialIcon className="text-slate-400">more_horiz</MaterialIcon>
            </div>
            <div className="space-y-8">
              {filteredActivities.length === 0 ? (
                <p className="text-sm font-medium text-slate-500">
                  No matching activity.
                </p>
              ) : filteredActivities.map((activity) => (
                <div className="group flex items-start gap-4" key={activity.time}>
                  <div
                    className={`mt-1 flex h-10 w-10 shrink-0 scale-90 items-center justify-center rounded-full transition-transform group-hover:scale-100 ${activity.tone}`}
                  >
                    <MaterialIcon className="text-lg">{activity.icon}</MaterialIcon>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-snug text-on-surface">
                      {activity.text}{" "}
                      <span className="font-bold text-primary">
                        {activity.highlight}
                      </span>
                    </p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

function KpiCard({
  description,
  icon,
  label,
  value,
}: {
  description: string;
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col justify-between rounded-2xl bg-surface-container-lowest p-6 transition-transform duration-300 hover:scale-[1.02] sm:p-8">
      <div>
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-container/30 text-secondary">
          <MaterialIcon className="text-2xl">{icon}</MaterialIcon>
        </div>
        <h3 className="mb-1 text-sm font-medium text-slate-500">{label}</h3>
        <p className="text-3xl font-bold tracking-tight text-on-surface">
          {value}
        </p>
      </div>
      <p className="mt-4 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function Avatar({ src }: { src: string }) {
  return (
    <Image
      alt="Dashboard user"
      className="rounded-full object-cover ring-2 ring-on-surface"
      height={32}
      src={src}
      width={32}
    />
  );
}
