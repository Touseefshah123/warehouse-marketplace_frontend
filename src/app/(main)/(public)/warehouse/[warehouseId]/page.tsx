// app/warehouse/[warehouseId]/page.tsx

import { WarehouseView } from "@/components/use-case/main/WarehousePage";
import { X_DIMENSIONS } from "@/lib/constants";

interface PageProps {
  params: {
    warehouseId: string;
  };
}

export default async function WarehousePage({ params }: PageProps) {
  const { warehouseId } = await params;

  return (
    <div className={`${X_DIMENSIONS}`}>
      <WarehouseView warehouseId={warehouseId} />
    </div>
  );
}
