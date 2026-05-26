"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getStoredUser, type AuthUser } from "../../_lib/api";
import { MaterialIcon } from "./material-icon";

type TopAppBarProps = {
  searchQuery: string;
  onMenuOpen: () => void;
  onSearchChange: (value: string) => void;
};

export function TopAppBar({
  searchQuery,
  onMenuOpen,
  onSearchChange,
}: TopAppBarProps) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const profileHref =
    user?.role === "ADMIN" ? "/dashboard" : "/user-dashboard";

  return (
    <header className="glass-nav fixed left-0 right-0 top-0 z-40 flex h-20 items-center justify-between px-4 shadow-[0_4px_32px_rgba(27,27,27,0.04)] sm:px-6 lg:left-72 lg:h-24 lg:px-10">
      <div className="flex max-w-2xl flex-1 items-center gap-4">
        <button
          className="-ml-2 cursor-pointer rounded-full p-2 text-on-surface hover:bg-surface-container lg:hidden"
          onClick={onMenuOpen}
          type="button"
        >
          <MaterialIcon>menu</MaterialIcon>
          <span className="sr-only">Open menu</span>
        </button>
        <div className="relative w-full">
          <MaterialIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-outline">
            search
          </MaterialIcon>
          <input
            className="w-full rounded-full border-none bg-surface-container-high py-2.5 pl-11 pr-4 text-sm text-on-surface transition-all placeholder:text-outline focus:ring-2 focus:ring-primary sm:py-3 sm:text-body-md"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search events..."
            type="search"
            value={searchQuery}
          />
        </div>
      </div>

      <div className="ml-4 flex items-center gap-2 sm:gap-6">
        {user ? (
          <Link
            aria-label="Open account dashboard"
            className="flex items-center gap-2 rounded-full border border-outline-variant/20 bg-surface-container-lowest px-3 py-2 text-sm font-bold text-on-surface transition-all hover:border-primary/30 hover:text-primary active:scale-95 sm:px-4"
            href={profileHref}
          >
            <MaterialIcon className="text-xl">account_circle</MaterialIcon>
            <span className="hidden max-w-36 truncate sm:block">
              {user.fullName}
            </span>
          </Link>
        ) : (
          <Link
            className="whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-bold tracking-wider text-white transition-all hover:opacity-90 active:scale-90 sm:px-6 sm:py-3 sm:text-label-md"
            href="/login"
          >
            LOGIN
          </Link>
        )}
      </div>
    </header>
  );
}
