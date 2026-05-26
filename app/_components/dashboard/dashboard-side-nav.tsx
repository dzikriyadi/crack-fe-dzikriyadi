"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearSession, getStoredUser, type AuthUser } from "../../_lib/api";
import { MaterialIcon } from "../home/material-icon";
import { adminProfile, dashboardNavItems } from "./dashboard-data";

type DashboardSideNavProps = {
  menuOpen: boolean;
  onClose: () => void;
};

export function DashboardSideNav({ menuOpen, onClose }: DashboardSideNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState<AuthUser | null>(null);

  useEffect(() => {
    setAdmin(getStoredUser());
  }, []);

  function handleLogout() {
    clearSession();
    router.replace("/login");
    router.refresh();
  }

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-[#f3f3f3]/95 tracking-tight antialiased backdrop-blur-[20px] transition-transform duration-300 lg:translate-x-0 dark:bg-slate-50 ${
        menuOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-full flex-col gap-6 p-8">
        <div className="mb-4 flex items-start justify-between gap-3">
          <Link className="flex items-center gap-3" href="/dashboard">
            <div>
              <h1 className="text-2xl font-black tracking-tight text-primary-container">
                KLIKANAN.dkk
              </h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Admin Dashboard
              </p>
            </div>
          </Link>
          <button
            className="cursor-pointer rounded-full p-2 text-on-surface hover:bg-white/70 lg:hidden"
            onClick={onClose}
            type="button"
          >
            <MaterialIcon>close</MaterialIcon>
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-2" aria-label="Dashboard">
          {dashboardNavItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === item.href
                : pathname.startsWith(item.href) && item.href;
            // : pathname.startsWith(item.href) && item.href !== "#"; ADD MORE FEATURES LATER

            return (
              <Link
                className={
                  isActive
                    ? "flex items-center gap-4 rounded-xl border-r-2 border-primary-container bg-white/50 px-4 py-3 font-bold text-primary-container transition-all duration-300 active:scale-95"
                    : "group flex items-center gap-4 rounded-xl px-4 py-3 text-slate-500 transition-all duration-300 hover:bg-white/50 hover:text-primary-container active:scale-95 dark:text-slate-400 dark:hover:bg-white/10"
                }
                href={item.href}
                key={item.label}
                onClick={onClose}
              >
                <MaterialIcon
                  className="text-xl transition-transform group-hover:scale-110"
                  // filled={isActive} ADD MORE FEATURES LATER
                >
                  {item.icon}
                </MaterialIcon>
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-outline-variant/10 bg-surface-container-lowest p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Image
              alt="Admin profile photo"
              className="rounded-full object-cover"
              height={40}
              src={adminProfile.avatar}
              width={40}
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-on-surface">
                {admin?.fullName ?? adminProfile.name}
              </p>
              <p className="truncate text-[10px] text-slate-500">
                {admin?.email ?? adminProfile.email}
              </p>
            </div>
          </div>
          <button
            aria-label="Logout admin account"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-error/10 bg-error-container px-4 py-2.5 text-xs font-black uppercase tracking-widest text-error transition-all duration-300 hover:bg-error hover:text-white active:scale-[0.98]"
            onClick={handleLogout}
            type="button"
          >
            <MaterialIcon className="text-base">logout</MaterialIcon>
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
