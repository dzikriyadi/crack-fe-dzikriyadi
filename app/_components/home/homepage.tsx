"use client";

import { useEffect, useMemo, useState } from "react";
import { api, EventItem } from "../../_lib/api";
import { CategoryTabs } from "./category-tabs";
import { FloatingDock } from "./floating-dock";
import { HeroSection } from "./hero-section";
import { ProductGrid } from "./product-grid";
import { SectionHeading } from "./section-heading";
import { SideNav } from "./side-nav";
import { TopAppBar } from "./top-app-bar";

export function Homepage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    api<{ items: EventItem[] }>("/events?limit=100")
      .then((data) => setEvents(data.items))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const categoryOptions = useMemo(
    () => [
      "All categories",
      ...Array.from(new Set(events.map((event) => event.category.name))),
    ],
    [events],
  );

  const filteredEvents = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return events.filter((event) => {
      const matchesCategory =
        selectedCategory === "All categories" ||
        event.category.name === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        [
          event.title,
          event.description,
          event.category.name,
          event.location ?? "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [events, searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {menuOpen ? (
        <button
          aria-label="Close menu overlay"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMenuOpen(false)}
          type="button"
        />
      ) : null}
      <SideNav menuOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="min-h-screen lg:ml-72">
        <TopAppBar
          searchQuery={searchQuery}
          onMenuOpen={() => setMenuOpen(true)}
          onSearchChange={setSearchQuery}
        />
        <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-36">
          {/* <HeroSection /> */}
          <CategoryTabs
            categories={categoryOptions}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          <SectionHeading resultCount={filteredEvents.length} />
          <ProductGrid events={filteredEvents} loading={loading} />
        </div>
        {/* <FloatingDock /> */}
      </main>
    </div>
  );
}
