import { WarehouseStats } from "@/components/use-case/main/admin/warehouse/WarehouseStat";
import { WarehouseAdminTable } from "@/components/use-case/main/admin/warehouse/WarehouseTable";

export default function WarehousesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-bold text-[#1A2B23]">Warehouses</h1>
        <p className="text-sm text-gray-500">Manage warehouse providers and listings</p>
      </div>
      <WarehouseStats />
      <WarehouseAdminTable />
    </div>
  );
}
