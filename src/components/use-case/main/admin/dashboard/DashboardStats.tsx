"use client";

import { useAdminDashboard } from "@/hooks/admin/dashboard";
import { AdminStatsGrid, AdminStatsGridSkeleton } from "../shared/statsGrid";
import type { StatItem } from "../types";

const trendBadge = (delta?: number) =>
  delta ? `${Math.abs(delta)}% ${delta > 0 ? "↑" : "↓"}` : undefined;

export function DashboardStats() {
  const { data, isLoading } = useAdminDashboard();

  if (isLoading) return <AdminStatsGridSkeleton cols={4} />;

  const m = data?.metrics;
  const stats: StatItem[] = [
    {
      label: "Total users",
      value: m ? m.totalUsers.toLocaleString("en-US") : "—",
      badge: m?.deltaUsersToday ? `+${m.deltaUsersToday} today` : undefined,
    },
    {
      label: "Active warehouses",
      value: m ? m.totalWarehouses.toLocaleString("en-US") : "—",
      badge: trendBadge(m?.deltaWarehouses),
    },
    {
      label: "Verified transporters",
      value: m ? m.verifiedTransporters.toLocaleString("en-US") : "—",
    },
    {
      label: "Monthly revenue",
      value: m
        ? `${m.currency} ${m.monthlyRevenue.toLocaleString("en-US")}`
        : "—",
      badge: trendBadge(m?.deltaRevenue),
    },
  ];

  return <AdminStatsGrid stats={stats} cols={4} />;
}
