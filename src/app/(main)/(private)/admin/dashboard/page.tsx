import { DashboardStats } from "@/components/use-case/main/admin/dashboard/DashboardStats";
import { UserDistributionChart } from "@/components/use-case/main/admin/dashboard/UserDistributionChart";
import { UserGrowthChart } from "@/components/use-case/main/admin/dashboard/UserGrowthChart";
import { UserVerificationChart } from "@/components/use-case/main/admin/dashboard/UserVerificationChart";
const AdminDashboard = () => {
  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A2B23]">Dashboard</h1>
          <p className="text-sm text-[#1A2B23]">
            Manage fleet operations and transport jobs
          </p>
        </div>

        <DashboardStats />
        <UserGrowthChart />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <UserDistributionChart />
          <UserVerificationChart />
        </div>
      </div>
    </>
  );
};
export default AdminDashboard;
