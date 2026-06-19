import StyledDivider from "@/components/common/StyledDivider";
import DonutChart_Custom from "@/components/use-case/global/Graphs/DonutChart_Custom";



const CAPACITY_DATA = [
  { name: "Dry", value: 68000, color: "#0F6D47" },
  { name: "Cold", value: 22000, color: "#19B5D1" },
  { name: "Frozen", value: 10000, color: "#F5B000" },
];

// {
//     "dryAmbient": {
//         "total": 6222,
//         "occupied": 0,
//         "available": 6222
//     },
//     "airConditioned": {
//         "total": 0,
//         "occupied": 0,
//         "available": 0
//     },
//     "cool": {
//         "total": 3900,
//         "occupied": 0,
//         "available": 3900
//     },
//     "frozen": {
//         "total": 0,
//         "occupied": 0,
//         "available": 0
//     }
// }

interface CapacityByStorageTypeProps {
  isLoading: boolean;
  utilizationData: {
    dryAmbient: {
      total: number;
      occupied: number;
      available: number;
    };
    airConditioned: {
      total: number;
      occupied: number;
      available: number;
    };
    cool: {
      total: number;
      occupied: number;
      available: number;
    };
    frozen: {
      total: number;
      occupied: number;
      available: number;
    };
  }
}

const SkeletonDonutChartCard = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full">
      {/* Title */}
      <div className="pb-4">
        <h2 className="text-xl font-bold text-slate-900">
          Capacity by Storage Type
        </h2>
      </div>
      <StyledDivider />

      {/* Utilization Summary */}
      <div className="p-5 rounded-2xl mb-6">
        <h3 className="text-sm font-bold text-slate-800 mb-4">
          Utilization Summary
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-slate-50 p-4 rounded-xl flex flex-col items-center border border-slate-100"
            >
              <div className="h-3 w-16 bg-slate-200 rounded animate-pulse mb-2" />
              <div className="h-4 w-12 bg-slate-200 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>

      {/* Donut Chart */}
      <div className="flex flex-col items-center gap-4">
        {/* Circle */}
        <div className="w-44 h-44 rounded-full bg-slate-200 animate-pulse relative">
          <div className="absolute inset-[28%] rounded-full bg-white" />
        </div>
        {/* Legend */}
        <div className="flex flex-col gap-2 w-full px-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-200 animate-pulse shrink-0" />
              <div className="h-3 bg-slate-200 rounded animate-pulse" style={{ width: `${50 + i * 15}%` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const NotEnoughDataDonut = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Circle */}
      <div className="w-50 h-50 rounded-full border-[44px]  border-slate-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">📭</span>
        </div>
      </div>
      {/* Text */}
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-sm font-medium text-slate-500">Not enough data</p>
        <p className="text-xs text-slate-400">Data will appear here once activity begins</p>
      </div>
    </div>
  );
};

const CapacityByStorageType = ({ isLoading, utilizationData }: CapacityByStorageTypeProps) => {

  const totalConsumed = utilizationData.dryAmbient.occupied + utilizationData.cool.occupied + utilizationData.frozen.occupied;

  const dataForChart = [
    { name: "Dry", value: Math.round((utilizationData.dryAmbient.occupied) / totalConsumed * 100), color: "#0F6D47" },
    { name: "Cold", value: Math.round((utilizationData.cool.occupied) / totalConsumed * 100), color: "#19B5D1" },
    { name: "Frozen", value: Math.round((utilizationData.frozen.occupied) / totalConsumed * 100), color: "#F5B000" },
  ];

  if (isLoading) return <SkeletonDonutChartCard />

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full">
      <div className="pb-4">
        <h2 className="text-xl font-bold text-slate-900">
          Capacity by Storage Type
        </h2>
      </div>
      <StyledDivider />

      {/* Utilization Summary */}
      <div className="p-5 rounded-2xl mb-6">
        <h3 className="text-sm font-bold text-slate-800 mb-4">
          Utilization Summary
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Dry Storage", val: `${utilizationData?.dryAmbient.occupied} / ${utilizationData?.dryAmbient.total}` },
            { label: "Cold Storage", val: `${utilizationData?.cool.occupied} / ${utilizationData?.cool.total}` },
            { label: "Frozen Storage", val: `${utilizationData?.frozen.occupied} / ${utilizationData?.frozen.total}` },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-primary/5 p-4 rounded-xl flex flex-col items-center border border-primary/10"
            >
              <span className="text-slate-500 text-[10px] mb-2">
                {item.label}
              </span>
              <span className="text-sm font-bold text-[#0a6847]">
                {item.val}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Donut Chart */}
      {totalConsumed > 0 ? <DonutChart_Custom data={dataForChart} /> : <div className="flex items-center justify-center py-8 text-slate-400">Not Enough Data</div>}
    </div>
  );
};

export default CapacityByStorageType;

// type DonutChartItem = {
//   name: string;
//   value: number;
//   color: string;
// };
