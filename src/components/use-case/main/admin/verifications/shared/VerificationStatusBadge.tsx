import type { VerificationStatus } from "@/api/admin/verification.api";

const badgeStyle: Record<VerificationStatus, string> = {
  Verified: "bg-[#006747] text-white",
  Pending: "bg-amber-500 text-white",
  "Not Verified": "bg-red-500 text-white",
  Rejected: "bg-red-500 text-white",
};

/** Display labels for verification statuses (backend value → UI label). */
export const VERIFICATION_STATUS_LABEL: Record<VerificationStatus, string> = {
  Verified: "Verified",
  Pending: "Pending",
  "Not Verified": "Unverified",
  Rejected: "Rejected",
};

interface VerificationStatusBadgeProps {
  status: VerificationStatus;
}

export const VerificationStatusBadge = ({
  status,
}: VerificationStatusBadgeProps) => {
  return (
    <span
      className={`inline-flex items-center text-[12px] font-medium leading-[16px] rounded-[20px] px-2 py-[2px] ${badgeStyle[status]}`}
    >
      {VERIFICATION_STATUS_LABEL[status]}
    </span>
  );
};
