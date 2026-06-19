import { AdminVerificationTable } from "@/components/use-case/main/admin/verifications/AdminVerificationTable";
import { VerificationStats } from "@/components/use-case/main/admin/verifications/VerificationStat";

const VerificationPage = () => {
  return (
    <>
      <div className="space-y-6">
        <VerificationStats />
        <AdminVerificationTable />
      </div>
    </>
  );
};
export default VerificationPage;
