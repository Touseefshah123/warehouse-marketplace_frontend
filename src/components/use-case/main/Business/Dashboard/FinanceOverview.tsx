import StyledDivider from "@/components/common/StyledDivider";
import DonutChart_Custom from "@/components/use-case/global/Graphs/DonutChart_Custom";

// const FINANCE_DATA = [
//   { label: "Dry", value: 68000, percentage: 68, color: "#0a6847" },
//   { label: "Cold", value: 22000, percentage: 22, color: "#00d1ff" },
//   { label: "Frozen", value: 10000, percentage: 10, color: "#ffb800" },
// ];

const FINANCE_DATA = [
  { name: "Dry", value: 6800, color: "#0F6D47" },
  { name: "Cold", value: 22000, color: "#19B5D1" },
  { name: "Frozen", value: 10000, color: "#F5B000" },
];

const FinanceOverview = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full">
      <div className="pb-4">
        <h2 className="text-xl font-bold text-slate-900">Finance Overview</h2>
      </div>
      <StyledDivider />

      {/* Summary Cards */}
      <div className="p-5 rounded-2xl mb-6">
        <h3 className="text-sm font-bold text-slate-800 mb-4">Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-primary/5 p-4 rounded-xl flex flex-col items-center border border-primary/10">
            <span className="text-slate-500 text-xs mb-2">
              This Month's Revenue
            </span>
            <span className="text-xl font-bold text-[#0a6847]">
              SAR 142,500
            </span>
          </div>
          <div className="bg-primary/5 p-4 rounded-xl flex flex-col items-center border border-primary/10">
            <span className="text-slate-500 text-xs mb-2">Pending Payouts</span>
            <span className="text-xl font-bold text-[#0a6847]">SAR 38,200</span>
          </div>
        </div>
      </div>

      {/* <DonutChart segments={FINANCE_DATA} /> */}
      <DonutChart_Custom data={FINANCE_DATA} />
    </div>
  );
};

export default FinanceOverview;
