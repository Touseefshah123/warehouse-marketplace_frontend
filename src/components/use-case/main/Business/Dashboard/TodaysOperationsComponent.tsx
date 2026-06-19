import StyledDivider from "@/components/common/StyledDivider";

interface OperationStatsProps {
  label: string;
  count: number;
  countColor?: string;
}

// Sub-component for individual metric cards
const OperationStatCard = ({
  label,
  count,
  countColor = "text-[#0a6847]",
}: OperationStatsProps) => (
  <div className="bg-primary/5 p-4 rounded-xl flex flex-col items-center justify-center border border-primary/10 min-w-[120px]">
    <span className="text-slate-500 text-xs mb-2">{label}</span>
    <span className={`text-2xl font-bold ${countColor}`}>{count}</span>
  </div>
);

const TodaysOperationsComponent = () => {
  return (
    <div className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      {/* Section Header */}
      <div className="pb-4">
        <h2 className="text-xl font-bold text-slate-900">Today's Operations</h2>
      </div>

      <StyledDivider />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inbound Shipments Section */}
        <div className="p-5 rounded-2xl">
          <h3 className="text-sm font-bold text-slate-800 mb-4">
            Inbound Shipments
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <OperationStatCard
              label="Scheduled"
              count={5}
              countColor="text-[#0a6847]"
            />
            <OperationStatCard
              label="Received"
              count={3}
              countColor="text-[#0a6847]"
            />
            <OperationStatCard
              label="Pending"
              count={2}
              countColor="text-[#0a6847]"
            />
          </div>
        </div>

        {/* Outbound Orders Section */}
        <div className="p-5 rounded-2xl">
          <h3 className="text-sm font-bold text-slate-800 mb-4">
            Outbound Orders
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <OperationStatCard
              label="Scheduled"
              count={5}
              countColor="text-[#0a6847]"
            />
            <OperationStatCard
              label="Dispatched"
              count={3}
              countColor="text-[#0a6847]"
            />
            <OperationStatCard
              label="Delayed"
              count={2}
              countColor="text-[#0a6847]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodaysOperationsComponent;
