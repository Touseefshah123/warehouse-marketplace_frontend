"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type DonutChartItem = {
  name: string;
  value: number;
  color: string;
};

type DonutChartProps = {
  data: DonutChartItem[];
  innerRadius?: number;
  outerRadius?: number;
};

export default function DonutChart_Custom({
  data,
  innerRadius = 50,
  outerRadius = 100,
}: DonutChartProps) {
  const total = data.reduce((acc, item) => acc + item.value, 0);

  // Custom label component with pointing lines
  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    index,
  }: any) => {
    const RADIAN = Math.PI / 180;
    const item = data[index];
    const percentage = ((item.value / total) * 100).toFixed(2);

    // Calculate positions
    const radius = outerRadius + 10; // Point where line starts from pie
    const x1 = cx + radius * Math.cos(-midAngle * RADIAN);
    const y1 = cy + radius * Math.sin(-midAngle * RADIAN);

    // Extended line position
    const lineLength = 40;
    const x2 = cx + (radius + lineLength) * Math.cos(-midAngle * RADIAN);
    const y2 = cy + (radius + lineLength) * Math.sin(-midAngle * RADIAN);

    // Determine text anchor based on position
    const isRightSide = x2 > cx;
    const textAnchor = isRightSide ? "start" : "end";

    // Horizontal line from the angled line
    const horizontalLineLength = 30;
    const x3 =
      isRightSide ? x2 + horizontalLineLength : x2 - horizontalLineLength;

    return (
      <g>
        {/* Angled line from pie to bend point */}
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={item.color}
          strokeWidth={1}
        />
        {/* Horizontal line */}
        <line
          x1={x2}
          y1={y2}
          x2={x3}
          y2={y2}
          stroke={item.color}
          strokeWidth={1}
        />
        {/* Label text */}
        <text
          x={isRightSide ? x3 + 5 : x3 - 5}
          y={y2 - 8}
          textAnchor={textAnchor}
          fill="#666"
          className="text-xs font-medium"
        >
          {item.name}
        </text>
        {/* Value and percentage */}
        <text
          x={isRightSide ? x3 + 5 : x3 - 5}
          y={y2 + 6}
          textAnchor={textAnchor}
          fill={item.color}
          className="text-sm font-medium"
        >
          {item.value.toLocaleString()} {percentage}%
        </text>
      </g>
    );
  };

  return (
    <div className="flex items-center gap-8 w-full justify-center">
      {/* Chart with labels */}
      <div className="w-[500px] h-[350px] relative grow">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={2}
              stroke="none"
              label={renderCustomLabel}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend on the right */}
      <div className="flex flex-col gap-3 min-w-25">
        {data.map((item, index) => {
          return (
            <div key={index} className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm font-medium text-gray-700">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
