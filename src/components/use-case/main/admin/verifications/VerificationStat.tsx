"use client";
import { AdminStatsGrid, AdminStatsGridSkeleton } from "../shared/statsGrid";
import { useAdminVerifications } from "@/hooks/admin/verification";
import type { StatItem } from "../types";

export function VerificationStats() {
  const { data, isLoading } = useAdminVerifications({ page: 1, limit: 1 });

  if (isLoading) return <AdminStatsGridSkeleton cols={3} />;
  const s = data?.data.stats;
  const stats: StatItem[] = [
    {
      label: "Total Pending",
      value: s ? s.totalPending.toLocaleString("en-US") : "—",
    },
    {
      label: "Verified Today",
      value: s ? s.verifiedToday.toLocaleString("en-US") : "—",
    },
  ];

  return <AdminStatsGrid stats={stats} cols={4} />;
}
