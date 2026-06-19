import StyledDivider from "@/components/common/StyledDivider";

interface ManagerAccountCardProps {
  name?: string;
  type?: string;
  workEmail?: string;
  commercialRegNumber?: string;
}

interface FieldRowProps {
  label: string;
  value?: string;
}

const FieldRow = ({ label, value }: FieldRowProps) => (
  <div className="flex justify-between items-start gap-2">
    <span className="text-[14px] font-semibold leading-[20px] text-[#1A2B23] shrink-0">
      {label}
    </span>
    <span
      className="text-[14px] font-normal leading-[20px] text-[#1A2B23] truncate text-right"
      title={value || "—"}
    >
      {value || "—"}
    </span>
  </div>
);

export const ManagerAccountCard = ({
  name,
  type,
  workEmail,
  commercialRegNumber,
}: ManagerAccountCardProps) => {
  return (
    <div
      className="bg-white rounded-xl p-5"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <h2 className="text-[20px] font-bold leading-[28px] text-[#1A2B23] mb-2">
        Manager Account Details
      </h2>
      <StyledDivider />
      <div
        className="mt-3 rounded-lg p-2 flex flex-col gap-2"
        style={{
          background: "#F4F7F6",
          border: "1px solid #DDDDDD",
        }}
      >
        <FieldRow label="Name" value={name} />
        <FieldRow label="Type" value={type} />
        <FieldRow label="Work Email" value={workEmail} />
        <FieldRow label="Commercial Reg Number" value={commercialRegNumber} />
      </div>
    </div>
  );
};
