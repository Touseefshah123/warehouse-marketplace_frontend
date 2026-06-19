
interface ChartSegment {
  label: string;
  value: number;
  percentage: number;
  color: string;
}

interface DonutChartProps {
  segments: ChartSegment[];
}

const DonutChart = ({ segments }: DonutChartProps) => {
  return (
    <div className="flex flex-col items-center py-6">
      <div className="relative w-64 h-64">
        {/* Simple SVG implementation of a donut chart */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full transform -rotate-90"
        >
          {segments.map((segment, i) => {
            // Calculating basic stroke-dasharray for visualization
            const offset = segments
              .slice(0, i)
              .reduce((acc, s) => acc + s.percentage, 0);
            return (
              <circle
                key={segment.label}
                cx="50"
                cy="50"
                r="35"
                fill="transparent"
                stroke={segment.color}
                strokeWidth="15"
                strokeDasharray={`${segment.percentage} ${100 - segment.percentage}`}
                strokeDashoffset={-offset}
                className="transition-all duration-1000 ease-out"
              />
            );
          })}
          {/* Inner white circle to create the "Donut" effect */}
          <circle cx="50" cy="50" r="15" fill="white" />
        </svg>

        {/* Dynamic Labels with Connectors based on image layout */}
        <div className="absolute inset-0 pointer-events-none">
          {segments.map((segment) => (
            <div
              key={`label-${segment.label}`}
              className="absolute w-full h-full"
            >
              {/* Label positioning logic would go here based on segment angle */}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2 mt-6 self-end mr-8">
        {segments.map((segment) => (
          <div
            key={`legend-${segment.label}`}
            className="flex items-center gap-2"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: segment.color }}
            />
            <span className="text-xs font-bold text-slate-600">
              {segment.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;
