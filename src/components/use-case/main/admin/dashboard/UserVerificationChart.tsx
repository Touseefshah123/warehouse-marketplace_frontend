"use client";

import StyledDivider from "@/components/common/StyledDivider";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { useMemo } from "react";
import { useAdminDashboard } from "@/hooks/admin/dashboard";
import { EmptyState } from "@/components/use-case/global/EmptyState";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const ChartSkeleton = () => (
  <div className="flex h-[280px] items-end gap-6 px-8 pb-8 animate-pulse">
    {[60, 45, 75, 35, 65, 50].map((h, i) => (
      <div
        key={i}
        className="flex-1 rounded-t bg-gray-100"
        style={{ height: `${h}%` }}
      />
    ))}
  </div>
);

export const UserVerificationChart = () => {
  const { data, isLoading, isError, error, refetch } = useAdminDashboard();

  // backend only returns months that have rows — fill the gaps with 0 so
  // every month from Jan to the current one shows on the axis
  const chartData = useMemo(() => {
    const points = data?.userVerifications ?? [];
    if (!points.length) return [];
    const byMonth = new Map(points.map((p) => [p.month, p.verifiedUsers]));
    return MONTHS.slice(0, new Date().getMonth() + 1).map((month) => ({
      month,
      verifiedUsers: byMonth.get(month) ?? 0,
    }));
  }, [data]);

  return (
    <div
      className="bg-white border border-gray-100 rounded-xl p-6"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <div className="mb-2">
        <h2 className="text-[20px] font-bold leading-[28px] text-black mb-1">
          User Verifications
        </h2>
        <StyledDivider />
      </div>

      {isLoading ? (
        <ChartSkeleton />
      ) : isError ? (
        <EmptyState
          variant="error-empty"
          title="Couldn't load user verifications"
          description={
            error?.message ?? "Something went wrong while loading the chart."
          }
          ctaLabel="Retry"
          onCtaClick={() => refetch()}
        />
      ) : chartData.length === 0 ? (
        <EmptyState
          title="No verification data"
          description="There are no user verifications to display yet."
        />
      ) : (
        <div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={chartData}
              margin={{ top: 5, right: 10, left: -20, bottom: 3 }}
              barSize={28}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#D6DBED" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={{ stroke: "#00001A4D", strokeWidth: 1 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                formatter={(value: number | undefined) => [
                  value?.toLocaleString() ?? "",
                  "Verified users",
                ]}
                contentStyle={{ borderRadius: 8, fontSize: 13 }}
                cursor={{ fill: "#f9fafb" }}
              />
              <Bar
                dataKey="verifiedUsers"
                name="Verified users"
                fill="#1D9E75"
                radius={[4, 4, 0, 0]}
                background={{ fill: "rgba(214,219,237,0.4)" }}
                minPointSize={3}
              />
            </BarChart>
          </ResponsiveContainer>

          <div className="flex items-center justify-center gap-2 pt-4">
            <span className="h-3 w-3 rounded-[3px] bg-[#1D9E75]" />
            <span className="text-[13px] text-gray-500">Verifications</span>
          </div>
        </div>
      )}
    </div>
  );
};
