"use client";

import FadeIntoView from "@/components/common/animations/FadeIntoView";
import {
  PopularLogistics,
  WarehouseDetails,
  WarehouseSummary,
} from "@/lib/imports/components";
import { usePublishedListing } from "@/hooks/discovery.hooks";
import EmptyState from "../../global/EmptyState";

interface WarehouseViewProps {
  warehouseId: string;
}

export function WarehouseView({ warehouseId }: WarehouseViewProps) {
  const {
    data: warehouseDetails,
    isLoading,
    isError,
  } = usePublishedListing(warehouseId);

  // if (isLoading) return <div>Loading...</div>;
  if (isError)
    return (
      <EmptyState
        title="Error"
        description="Error loading warehouse details."
      />
    );
  if (isLoading || !warehouseDetails) {
    return (
      <EmptyState
        title="Loading Warehouse Details"
        description="Please wait while we load warehouse details."
      />
    );
  }

  return (
    <>
      {/* <!-- Main div --> */}
      <div className="pt-8 space-y-4">
        {/* <!-- Warehouse details --> */}
        <div className="flex gap-4 flex-col-reverse lg:flex-row">
          {/* <!-- Left Content --> */}
          <FadeIntoView>
            <WarehouseDetails data={warehouseDetails} />
          </FadeIntoView>
          {/* <!-- Right Content --> */}
          <FadeIntoView>
            <WarehouseSummary data={warehouseDetails} />
          </FadeIntoView>
        </div>

        {/* <!-- Suggested warehouses --> */}
        <PopularLogistics type="POPULAR_LOGISTICS" />
      </div>
    </>
  );
}
