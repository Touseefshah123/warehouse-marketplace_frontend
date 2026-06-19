interface WarehouseViewProps {
  warehouseId: string;
}

export function WarehouseView({ warehouseId }: WarehouseViewProps) {
  return (
    <>
      {/* <!-- Main div --> */}
      <div className="bg-green-50 p-4 space-y-4">
        {/* <!-- Warehouse details --> */}
        <div className="bg-green-100 p-4 flex gap-4">
          {/* <!-- Left Content --> */}
          <div className="bg-green-200 grow space-y-[48px]">
            {/* <!-- Image --> */}
            <div className="bg-slate-300 h-96 rounded-2xl p-4"> Image</div>

            {/* <!-- About this facility --> */}
            <div className="space-y-[16px]">
              <h2>About this Facility {warehouseId}</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sint
                natus aut error doloribus magnam, itaque magni reiciendis!
                Consequuntur ducimus beatae, vero perspiciatis dolorum eaque
                sunt! Possimus aperiam enim ipsum vero.
              </p>
            </div>

            {/* <!-- Location and Acc --> */}
            <div className="space-y-[16px]">
              <h2>Location and Acc</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sint
                natus aut error doloribus magnam, itaque magni reiciendis!
                Consequuntur ducimus beatae, vero perspiciatis dolorum eaque
                sunt! Possimus aperiam enim ipsum vero.
              </p>
            </div>

            {/* <!-- Ratings and reviews --> */}
            <div className="space-y-[16px]">
              <h2>Ratings and reviews</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sint
                natus aut error doloribus magnam, itaque magni reiciendis!
                Consequuntur ducimus beatae, vero perspiciatis dolorum eaque
                sunt! Possimus aperiam enim ipsum vero.
              </p>
            </div>
          </div>
          {/* <!-- Right Content --> */}
          <div className="bg-green-200 h-20 w-[384px]">summary</div>
        </div>

        {/* <!-- Suggested warehouses --> */}
        <div className="bg-green-100 text-6xl p-4">Suggestions</div>
      </div>
    </>
  );
}
