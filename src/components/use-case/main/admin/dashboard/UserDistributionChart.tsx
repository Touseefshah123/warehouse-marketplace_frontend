"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import StyledDivider from "@/components/common/StyledDivider";
import { useAdminDashboard } from "@/hooks/admin/dashboard";
import { EmptyState } from "@/components/use-case/global/EmptyState";
import type { UserDistributionItem } from "@/api/admin/dashboard.api";

function useIsSmallScreen(breakpoint = 768) {
  const [isSmall, setIsSmall] = useState(false);
  useEffect(() => {
    const check = () => setIsSmall(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);
  return isSmall;
}

const LEGEND_ICONS: Record<string, string> = {
  Businesses: "/admin/business.png",
  Individuals: "/admin/individual.png",
  Warehouses: "/admin/warehouse.png",
  Transporters: "/admin/transport.png",
};

const SEGMENT_COLORS: Record<UserDistributionItem["name"], string> = {
  Businesses: "#006747",
  Individuals: "#378ADD",
  Warehouses: "#E78300",
  Transporters: "#FF4444",
};

const renderCustomLabel = ({
  cx,
  cy,
  midAngle,
  outerRadius,
  name,
  value,
}: any) => {
  const color = SEGMENT_COLORS[name as UserDistributionItem["name"]] ?? "#888";
  const RADIAN = Math.PI / 180;

  const edgeX = cx + (outerRadius + 6) * Math.cos(-midAngle * RADIAN);
  const edgeY = cy + (outerRadius + 6) * Math.sin(-midAngle * RADIAN);
  const elbowX = cx + (outerRadius + 28) * Math.cos(-midAngle * RADIAN);
  const elbowY = cy + (outerRadius + 28) * Math.sin(-midAngle * RADIAN);
  const isRight = elbowX > cx;
  const lineLen = 70;
  const endX = elbowX + (isRight ? lineLen : -lineLen);
  const endY = elbowY;
  const textX = (elbowX + endX) / 2;

  return (
    <g>
      <path
        d={`M ${edgeX} ${edgeY} L ${elbowX} ${elbowY} L ${endX} ${endY}`}
        fill="none"
        stroke={color}
        strokeWidth={1}
      />
      <text
        x={textX}
        y={endY - 5}
        textAnchor="middle"
        fill="rgba(0,0,0,0.698)"
        fontSize={12}
        fontFamily="Inter"
        fontWeight={400}
      >
        {name}
      </text>
      <text
        x={textX}
        y={endY + 11}
        textAnchor="middle"
        fill={color}
        fontSize={12}
        fontFamily="Inter"
        fontWeight={400}
      >
        {value.toLocaleString()}
      </text>
    </g>
  );
};

const Legend = ({
  items,
  showValues,
}: {
  items: UserDistributionItem[];
  showValues?: boolean;
}) => (
  <div className="flex flex-row flex-wrap md:flex-col gap-3 w-full md:w-auto">
    {items.map((d) => (
      <div key={d.name} className="flex items-center gap-2 min-w-[120px]">
        <Image
          src={LEGEND_ICONS[d.name]}
          alt={d.name}
          width={18}
          height={18}
          className="shrink-0"
        />
        <span className="text-sm text-gray-600">{d.name}</span>
        {showValues && (
          <span
            className="text-sm font-semibold ml-auto"
            style={{ color: SEGMENT_COLORS[d.name] ?? "#888" }}
          >
            {d.value.toLocaleString()}
          </span>
        )}
      </div>
    ))}
  </div>
);

const ChartSkeleton = () => (
  <div className="flex flex-col md:flex-row items-center justify-between mt-4 gap-6 animate-pulse">
    <div
      className="flex w-full md:w-[343px] items-center justify-center"
      style={{ height: 320 }}
    >
      <div className="h-[220px] w-[220px] rounded-full border-[30px] border-gray-100" />
    </div>
    <div className="flex flex-row flex-wrap md:flex-col gap-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-4 w-28 rounded bg-gray-100" />
      ))}
    </div>
  </div>
);

export const UserDistributionChart = () => {
  const { data, isLoading, isError, error, refetch } = useAdminDashboard();
  const isSmall = useIsSmallScreen();

  const distribution: UserDistributionItem[] = data?.userDistribution?.length
    ? data.userDistribution
    : data?.userGrowth
      ? [
          { name: "Businesses", value: data.userGrowth.totals.businesses },
          { name: "Individuals", value: data.userGrowth.totals.individuals },
          { name: "Warehouses", value: data.userGrowth.totals.warehouses },
          { name: "Transporters", value: data.userGrowth.totals.transporters },
        ]
      : [];

  const chartData = distribution
    .filter((d) => d.value > 0)
    .map((d) => ({ ...d, fill: SEGMENT_COLORS[d.name] ?? "#888" }));
  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  const chartMargin = isSmall
    ? { top: 10, right: 10, bottom: 10, left: 10 }
    : { top: 44, right: 70, bottom: 44, left: 83 };

  return (
    <div
      className="bg-white border border-gray-100 rounded-xl p-6"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <h2 className="text-[20px] font-bold leading-[28px] text-black mb-1">
        User Distribution
      </h2>
      <StyledDivider />

      {isLoading ? (
        <ChartSkeleton />
      ) : isError ? (
        <EmptyState
          variant="error-empty"
          title="Couldn't load user distribution"
          description={
            error?.message ?? "Something went wrong while loading the chart."
          }
          ctaLabel="Retry"
          onCtaClick={() => refetch()}
        />
      ) : chartData.length === 0 ? (
        <EmptyState
          title="No user distribution data"
          description="There is no user distribution data to display yet."
        />
      ) : (
        <div className="flex flex-col md:flex-row items-center justify-between mt-4 gap-6">
          {/* fixed-size container so ResponsiveContainer always has measurable dimensions */}
          <div
            className="relative shrink-0 w-full md:w-[343px]"
            style={{ height: 320 }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={chartMargin}>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                  strokeWidth={0}
                  startAngle={90}
                  endAngle={-270}
                  labelLine={false}
                  label={isSmall ? false : renderCustomLabel}
                />
                <Tooltip
                  formatter={(value: number | undefined) =>
                    value?.toLocaleString() ?? ""
                  }
                  contentStyle={{ borderRadius: 8, fontSize: 13 }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* center total — positioned to sit inside the donut hole */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-2xl font-medium text-gray-900">
                {total.toLocaleString()}
              </span>
            </div>
          </div>

          {/* right legend — shows values on mobile since external labels are hidden */}
          <Legend items={distribution} showValues={isSmall} />
        </div>
      )}
    </div>
  );
};
