import StyledDivider from "@/components/common/StyledDivider";

interface BusinessInfoCardProps {
  legalName?: string;
  businessType?: string;
  countryOfReg?: string;
  website?: string;
}

interface FieldRowProps {
  label: string;
  value?: string;
}

const FieldRow = ({ label, value }: FieldRowProps) => (
  <div className="flex justify-between items-center gap-2">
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

export const BusinessInfoCard = ({
  legalName,
  businessType,
  countryOfReg,
  website,
}: BusinessInfoCardProps) => {
  return (
    <div
      className="bg-white rounded-xl p-5"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <h2 className="text-[20px] font-bold leading-[28px] text-[#1A2B23] mb-2">
        Business Information
      </h2>
      <StyledDivider />
      <div
        className="mt-3 rounded-lg p-2 flex flex-col gap-2"
        style={{
          background: "#F4F7F6",
          border: "1px solid #DDDDDD",
        }}
      >
        <FieldRow label="Legal Name" value={legalName} />
        <FieldRow label="Business Type" value={businessType} />
        <FieldRow label="Country of Reg" value={countryOfReg} />
        <FieldRow label="Website" value={website} />
      </div>
    </div>
  );
};
