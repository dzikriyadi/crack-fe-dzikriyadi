import type { Metadata } from "next";
import { DashboardShell } from "../_components/dashboard/dashboard-shell";

export const metadata: Metadata = {
  title: "Admin Dashboard | Klikanan",
  description: "Klikanan admin dashboard.",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DashboardShell>{children}</DashboardShell>;
}
