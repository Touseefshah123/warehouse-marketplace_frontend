import StyledDivider from "@/components/common/StyledDivider";

interface QuickStatsCardProps {
  allocated?: number;
  currentlyUsed?: number;
  availableWithinBooking?: number;
}

const StatRow = ({ label, value }: { label: string; value?: number }) => (
  <div className="flex justify-between items-center">
    <span className="text-[14px] font-semibold leading-[20px] text-[#1A2B23]">
      {label}
    </span>
    <span className="text-[14px] font-normal leading-[20px] text-[#1A2B23]">
      {value !== undefined ? `${value} pallets` : "—"}
    </span>
  </div>
);

export const QuickStatsCard = ({
  allocated,
  currentlyUsed,
  availableWithinBooking,
}: QuickStatsCardProps) => {
  return (
    <div
      className="bg-white rounded-[16px] p-4 flex flex-col gap-4"
      style={{ border: "1px solid #DDDDDD" }}
    >
      <div>
        <h2 className="text-[20px] font-bold leading-[28px] text-[#1A2B23] mb-2">
          Quick Stats
        </h2>
        <StyledDivider />
      </div>
      <div className="flex flex-col gap-4">
        <StatRow label="Allocated" value={allocated} />
        <StatRow label="Currently Used" value={currentlyUsed} />
        <StatRow label="Available Within Booking" value={availableWithinBooking} />
      </div>
    </div>
  );
};
