"use client";

import { AdminStatsGrid, AdminStatsGridSkeleton } from "../shared/statsGrid";
import { useAdminWarehouses } from "@/hooks/admin/warehouse";
import type { StatItem } from "../types";

export function WarehouseStats() {
  const { data, isLoading } = useAdminWarehouses({ page: 1, limit: 8 });

  if (isLoading) return <AdminStatsGridSkeleton cols={5} />;

  const s = data?.data.stats;
  const stats: StatItem[] = [
    {
      label: "Total Warehouses",
      value: s ? s.totalWarehouses.toLocaleString("en-US") : "—",
    },
    {
      label: "Verified Warehouses",
      value: s ? s.verifiedWarehouses.toLocaleString("en-US") : "—",
    },
    {
      label: "Active Listings",
      value: s ? s.activeListings.toLocaleString("en-US") : "—",
    },
    {
      label: "Total Capacity",
      value: s ? `${s.totalCapacity.toLocaleString("en-US")} ` : "—",
    },
    {
      label: "Average Occupancy",
      value: s ? `${s.averageOccupancy}%` : "—",
    },
  ];

  return <AdminStatsGrid stats={stats} cols={5} />;
}
