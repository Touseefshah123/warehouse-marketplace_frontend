import type { AdminStatsCardProps } from "../types";

export function AdminStatsCard({ label, value, badge }: AdminStatsCardProps) {
  return (
    <div
      className="bg-white border border-gray-100 shadow- rounded-xl p-4"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <p className="text-sm font-bold text-[#1A2B23] mb-2 leading-snug">{label}</p>
      <div className="flex items-end justify-between gap-1 flex-wrap">
        <p className="text-xl font-bold text-primary truncate max-w-full">{value}</p>
        {badge && (
          <span className="text-xs text-primary px-1.5 py-0.5 rounded-md shrink-0">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}
