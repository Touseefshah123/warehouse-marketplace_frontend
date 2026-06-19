"use client";

import { AdminStatsGrid, AdminStatsGridSkeleton } from "../shared/statsGrid";
import { useAdminCustomer } from "@/hooks/admin/customer";
import type { StatItem } from "../types";

export function CustomerStats() {
  const { data, isLoading } = useAdminCustomer({ page: 1, limit: 8 });

  if (isLoading) return <AdminStatsGridSkeleton cols={5} />;
  const s = data?.data.stats;
  const stats: StatItem[] = [
    {
      label: "Total customers",
      value: s ? s.totalCustomers.toLocaleString("en-US") : "—",
    },
    {
      label: "Businesses",
      value: s ? s.totalBusiness.toLocaleString("en-US") : "—",
    },
    {
      label: "Individuals",
      value: s ? s.totalIndividual.toLocaleString("en-US") : "—",
    },
    {
      label: "Active customers",
      value: s ? s.activeCustomers.toLocaleString("en-US") : "—",
    },
    {
      label: "Verified accounts",
      value: s ? s.verifiedAccounts.toLocaleString("en-US") : "—",
    },
  ];

  return <AdminStatsGrid stats={stats} cols={5} />;
}
