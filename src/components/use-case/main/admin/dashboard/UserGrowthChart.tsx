"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import type { UserGrowthPoint } from "@/api/admin/dashboard.api";
import { useAdminDashboard } from "@/hooks/admin/dashboard";
import { EmptyState } from "@/components/use-case/global/EmptyState";
import StyledDivider from "@/components/common/StyledDivider";
import { AdminDateRangePicker } from "../shared/AdminDatePicker";
import { AdminPaginationArrows } from "../shared/AdminPagination";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const LEGEND_ICONS: Record<string, string> = {
  Businesses: "/admin/business.png",
  Individuals: "/admin/individual.png",
  Warehouses: "/admin/warehouse.png",
  Transporters: "/admin/transport.png",
};

const CustomLegend = ({
  payload,
}: {
  payload?: Array<{ value: string; color: string }>;
}) => {
  if (!payload) return null;
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 pt-5">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-2">
          <Image
            src={LEGEND_ICONS[entry.value]}
            alt={entry.value}
            width={18}
            height={18}
            className="shrink-0"
          />
          <span className="text-[13px] text-gray-500">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

const MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

const LIMIT = 6;

const ChartSkeleton = () => (
  <div className="pt-2 animate-pulse">
    <div className="h-[280px] w-full rounded-lg bg-gray-100" />
    <div className="flex items-center justify-center gap-6 pt-5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-4 w-24 rounded bg-gray-100" />
      ))}
    </div>
  </div>
);

export function UserGrowthChart() {
  const {
    data: dashboard,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminDashboard();
  const [page, setPage] = useState(1);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const points: UserGrowthPoint[] = useMemo(
    () => dashboard?.userGrowth?.points ?? [],
    [dashboard],
  );

  const filtered = useMemo(() => {
    let result = points;
    if (fromDate) {
      const from = new Date(fromDate).getMonth();
      result = result.filter((d) => MONTH_INDEX[d.month] >= from);
    }
    if (toDate) {
      const to = new Date(toDate).getMonth();
      result = result.filter((d) => MONTH_INDEX[d.month] <= to);
    }
    return result;
  }, [points, fromDate, toDate]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / LIMIT));
  const pagedData = filtered.slice((page - 1) * LIMIT, page * LIMIT);
  const hasDateFilter = Boolean(fromDate || toDate);

  const clearFilter = () => {
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  return (
    <div
      className="bg-white border border-gray-100 rounded-xl p-6"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
        <h2 className="text-[20px] font-bold leading-[28px] text-black">
          User Growth
        </h2>

        <div className="flex items-center gap-3 text-[#0a6847] self-end sm:self-auto">
          <AdminDateRangePicker
            fromDate={fromDate}
            toDate={toDate}
            onFromChange={(val) => {
              setFromDate(val);
              setPage(1);
            }}
            onToChange={(val) => {
              setToDate(val);
              setPage(1);
            }}
            onClear={clearFilter}
          />
          <AdminPaginationArrows
            page={page}
            totalPages={totalPages}
            onChange={setPage}
          />
        </div>
      </div>
      <StyledDivider />

      {isLoading ? (
        <ChartSkeleton />
      ) : isError ? (
        <EmptyState
          variant="error-empty"
          title="Couldn't load user growth"
          description={
            error?.message ?? "Something went wrong while loading the chart."
          }
          ctaLabel="Retry"
          onCtaClick={() => refetch()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No user growth data"
          description={
            hasDateFilter
              ? "No data matches the selected date range."
              : "There is no user growth data to display yet."
          }
          ctaLabel={hasDateFilter ? "Clear Filters" : undefined}
          onCtaClick={hasDateFilter ? clearFilter : undefined}
        />
      ) : (
        <div className="pt-2">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart
              data={pagedData}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f0f0f0"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #f0f0f0",
                  fontSize: 13,
                }}
              />
              <Line
                dataKey="businesses"
                name="Businesses"
                stroke="#006747"
                strokeWidth={1}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                dataKey="individuals"
                name="Individuals"
                stroke="#378ADD"
                strokeWidth={1}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                dataKey="warehouses"
                name="Warehouses"
                stroke="#E78300"
                strokeWidth={1}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                dataKey="transporters"
                name="Transporters"
                stroke="#FF4444"
                strokeWidth={1}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>

          <CustomLegend
            payload={[
              { value: "Businesses", color: "#006747" },
              { value: "Individuals", color: "#378ADD" },
              { value: "Warehouses", color: "#E78300" },
              { value: "Transporters", color: "#FF4444" },
            ]}
          />
        </div>
      )}
    </div>
  );
}
