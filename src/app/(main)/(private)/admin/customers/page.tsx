import { CustomerStats } from "@/components/use-case/main/admin/customers/CustomerStat";
import { CustomerAdminTable } from "@/components/use-case/main/admin/customers/CustomersTable";

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-bold text-[#1A2B23]">Customers</h1>
        <p className="text-sm text-gray-500">
          Manage customer accounts and activity
        </p>
      </div>
      <CustomerStats />
      <CustomerAdminTable />
    </div>
  );
}
