import StyledDivider from "@/components/common/StyledDivider";

// Define the shape of an individual data point
export interface ChartDataPoint {
  label: string;
  value: number;
}

interface BarChartHorizontalProps {
  /** Array of data points with a label and numeric value */
  data: ChartDataPoint[];
  /** The unit label shown in the legend (e.g., "Pallets") */
  legendLabel: string;
  /** The maximum value for the chart scale (default is 50 based on mockup) */
  maxValue?: number;
  /** Optional title for the chart section */
  title?: string;
}

const BarChart_Horizontal = ({
  data,
  legendLabel,
  maxValue = 50,
  title,
}: BarChartHorizontalProps) => {
  return (
    <div className="w-full">
      {/* Dynamic Title */}
      {title && (
        <h2 className="text-xl font-bold text-slate-900 mb-4">{title}</h2>
      )}
      <StyledDivider />

      <div className="space-y-4 pt-4">
        {data.map((item) => {
          // Calculate percentage based on maxValue prop
          const percentage =
            maxValue > 0 ? Math.min((item.value / maxValue) * 100, 100) : 0;

          return (
            <div key={item.label} className="flex items-center gap-4">
              <span
                title={item.label}
                className="w-24 text-xs font-bold text-slate-500 text-start cursor-default truncate"
              >
                {item.label}
              </span>
              <div className="flex-1 h-8 bg-[#0a6847]/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0a6847] rounded-full transition-all duration-1000 ease-out text-white flex justify-end pr-3 items-center"
                  style={{ width: `${percentage}%` }}
                >
                  {/* {item.value} */}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex justify-center items-center gap-2 pt-6">
        <div className="w-3 h-3 bg-[#0a6847]" />
        <span className="text-xs font-bold text-slate-500">{legendLabel}</span>
      </div>
    </div>
  );
};

export default BarChart_Horizontal;
