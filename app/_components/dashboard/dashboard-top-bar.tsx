"use client";

import { MaterialIcon } from "../home/material-icon";
import { useDashboardShell } from "./dashboard-shell";

type DashboardTopBarProps = {
  title?: string;
  eyebrow?: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
};

export function DashboardTopBar({
  title,
  eyebrow,
  searchPlaceholder = "Search analytics...",
  searchValue = "",
  onSearchChange,
}: DashboardTopBarProps) {
  const { openMenu } = useDashboardShell();
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.05)] backdrop-blur-[24px] dark:bg-slate-50">
      <div className="flex flex-col gap-4 px-4 py-4 text-sm font-medium sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-6">
        <div className="flex items-center gap-4">
          <button
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-600 hover:bg-surface-container lg:hidden"
            onClick={openMenu}
            type="button"
          >
            <MaterialIcon>menu</MaterialIcon>
            <span className="sr-only">Open menu</span>
          </button>
          {title ? (
            <h2 className="text-xl font-bold tracking-tight text-on-surface">
              {title}
            </h2>
          ) : null}
          {eyebrow ? (
            <>
              <div className="h-4 w-px bg-outline-variant/30" />
              <p className="text-slate-500">{eyebrow}</p>
            </>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <div className="group relative w-full sm:w-auto">
            <MaterialIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-primary-container">
              search
            </MaterialIcon>
            <input
              className="w-full rounded-xl border-none bg-surface-container-high py-2 pl-10 pr-4 text-sm transition-all focus:ring-2 focus:ring-primary-container/20 sm:w-64"
              onChange={(event) => onSearchChange?.(event.target.value)}
              placeholder={searchPlaceholder}
              type="search"
              value={searchValue}
            />
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            {["notifications", "settings", "help"].map((icon) => (
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-surface-container focus:ring-2 focus:ring-primary-container/20 dark:text-slate-300"
                key={icon}
                type="button"
              >
                <MaterialIcon>{icon}</MaterialIcon>
                <span className="sr-only">{icon}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
