import { AdminStatsCard } from "@/components/use-case/main/admin/shared/AdminStatsCard";
import type { AdminStatsGridProps } from "../types";

const GRID_COLS: Record<3 | 4 | 5, string> = {
  3: "grid grid-cols-3 gap-3",
  4: "grid grid-cols-2 md:grid-cols-4 gap-3",
  5: "grid grid-cols-2 lg:grid-cols-5 gap-3",
};

export function AdminStatsGrid({ stats, cols = 4 }: AdminStatsGridProps) {
  return (
    <div className={GRID_COLS[cols]}>
      {stats.map((s) => (
        <AdminStatsCard
          key={s.label}
          label={s.label}
          value={s.value}
          badge={s.badge}
        />
      ))}
    </div>
  );
}

export function AdminStatsGridSkeleton({ cols = 4 }: { cols?: 3 | 4 | 5 }) {
  return (
    <div className={GRID_COLS[cols]}>
      {Array.from({ length: cols }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-gray-100 rounded-xl p-4 animate-pulse"
          style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
        >
          <div className="h-4 w-28 rounded bg-gray-100 mb-3" />
          <div className="h-7 w-20 rounded bg-gray-100" />
        </div>
      ))}
    </div>
  );
}
