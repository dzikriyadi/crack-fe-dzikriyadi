"use client";

import { createContext, useContext, useState } from "react";
import { DashboardSideNav } from "./dashboard-side-nav";

type DashboardShellContextValue = {
  openMenu: () => void;
};

const DashboardShellContext =
  createContext<DashboardShellContextValue | null>(null);

export function useDashboardShell() {
  const context = useContext(DashboardShellContext);
  if (!context) {
    throw new Error("useDashboardShell must be used within DashboardShell");
  }
  return context;
}

export function DashboardShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <DashboardShellContext.Provider
      value={{ openMenu: () => setMenuOpen(true) }}
    >
    <div className="min-h-screen bg-surface text-on-surface antialiased selection:bg-primary-container/30">
      {menuOpen ? (
        <button
          aria-label="Close dashboard menu overlay"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMenuOpen(false)}
          type="button"
        />
      ) : null}
      <DashboardSideNav
        menuOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
      <div className="min-h-screen lg:ml-72">
        {children}
      </div>
    </div>
    </DashboardShellContext.Provider>
  );
}
