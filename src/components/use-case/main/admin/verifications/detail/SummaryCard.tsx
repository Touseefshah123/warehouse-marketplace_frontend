import StyledDivider from "@/components/common/StyledDivider";
import { VerificationStatusBadge } from "../shared/VerificationStatusBadge";
import type { VerificationStatus } from "@/api/admin/verification.api";

interface SummaryCardProps {
  submittedDate?: string;
  type?: string;
  status?: VerificationStatus;
  onProceedToVerify?: () => void;
}

interface FieldRowProps {
  label: string;
  children: React.ReactNode;
}

const FieldRow = ({ label, children }: FieldRowProps) => (
  <div className="flex justify-between items-center">
    <span className="text-[14px] font-semibold leading-[20px] text-[#1A2B23]">
      {label}
    </span>
    {children}
  </div>
);

export const SummaryCard = ({
  submittedDate,
  type,
  status,
  onProceedToVerify,
}: SummaryCardProps) => {
  const showProceedButton =
    status === "Pending" || status === "Not Verified";

  return (
    <div
      className="bg-white rounded-[16px] p-4 flex flex-col gap-4"
      style={{ border: "1px solid #DDDDDD" }}
    >
      <div>
        <h2 className="text-[20px] font-bold leading-[28px] text-[#1A2B23] mb-2">
          Summary
        </h2>
        <StyledDivider />
      </div>

      <div className="flex flex-col gap-4">
        <FieldRow label="Submitted Date">
          <span className="text-[14px] font-normal leading-[20px] text-[#1A2B23]">
            {submittedDate || "—"}
          </span>
        </FieldRow>

        <FieldRow label="Type">
          <span className="text-[14px] font-normal leading-[20px] text-[#1A2B23]">
            {type || "—"}
          </span>
        </FieldRow>

        <FieldRow label="Status">
          {status ? (
            <VerificationStatusBadge status={status} />
          ) : (
            <span className="text-[14px] font-normal text-[#1A2B23]">—</span>
          )}
        </FieldRow>
      </div>

      {showProceedButton && (
        <button
          type="button"
          onClick={onProceedToVerify}
          className="w-full py-2.5 rounded-lg text-[14px] font-semibold leading-[20px] text-white bg-[#006747] hover:bg-[#005538] transition-colors"
        >
          Proceed to Verify
        </button>
      )}
    </div>
  );
};
