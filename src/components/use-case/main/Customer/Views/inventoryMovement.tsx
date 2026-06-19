"use client";
import TypographyComponent from "@/components/common/TypographyComponent";
import StyledDivider from "@/components/common/StyledDivider";
import EmptyState from "@/components/use-case/global/EmptyState";
import { useInventoryMovements } from "@/hooks/buyer/buyerInventory.hooks";
import { formatDate } from "@/lib/helpers/format";
import { MovementStatus } from "@/api/buyer/inventory.api";

type Props = {
    bookingId: string;
};

const COLUMNS = ["Reference", "Date", "Type", "Quantity", "Status"];

const STATUS_CONFIG: Record<MovementStatus, { label: string; className: string }> = {
    RECEIVED: { label: "Received", className: "bg-[#006747] text-white" },
    DISPATCHED: { label: "Dispatched", className: "bg-[#F4A528] text-white" },
};

const StatusBadge = ({ status }: { status: MovementStatus }) => {
    const config = STATUS_CONFIG[status] ?? { label: status, className: "bg-gray-400 text-white" };
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.className}`}>
            {config.label}
        </span>
    );
};

const InventoryMovement = ({ bookingId }: Props) => {
    const { data, isLoading, isError, error } = useInventoryMovements(bookingId);
    const movements = data?.movements ?? [];

    return (
        <div className="bg-white rounded-xl p-3 flex flex-col gap-3 shadow-[0px_1px_3px_0px_#0000001A]">
            <div>
                <TypographyComponent className="font-bold text-[#1A2B23]">
                    Inventory Movement
                </TypographyComponent>
                <StyledDivider />
            </div>

            {isLoading && (
                <div className="flex flex-col gap-2 py-2 min-w-[520px]">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex gap-2">
                            {Array.from({ length: 5 }).map((__, j) => (
                                <div key={j} className="flex-1 h-8 bg-slate-100 rounded animate-pulse" />
                            ))}
                        </div>
                    ))}
                </div>
            )}

            {isError && (
                <EmptyState
                    variant="error-empty"
                    title="Couldn't load movements"
                    description={error?.message ?? "Something went wrong while fetching movements."}
                />
            )}

            {!isLoading && !isError && (
                <div className="flex flex-col overflow-x-auto">
                    <div className="flex border-b border-gray-200 min-w-[520px]">
                        {COLUMNS.map((col) => (
                            <div
                                key={col}
                                className="flex-1 h-10 flex items-center px-2 text-sm font-medium leading-5 text-[#006747] border-b border-gray-200"
                            >
                                {col}
                            </div>
                        ))}
                    </div>

                    {movements.length === 0 ? (
                        <EmptyState
                            title="No movements yet"
                            description="Inbound and outbound activity for this booking will appear here."
                        />
                    ) : (
                        <div className="min-w-[520px]">
                            {movements.map((row) => (
                                <div
                                    key={row.id}
                                    className="flex border-b border-gray-100 last:border-0 hover:bg-[#F4F7F6] transition-colors"
                                >
                                    <span title={row.id} className="flex-1 px-2 py-3 text-sm font-normal text-[#1A2B23] truncate max-w-xs">
                                        {row.id}
                                    </span>
                                    <span className="flex-1 px-2 py-3 text-sm font-normal text-[#1A2B23]">
                                        {formatDate(row.occurredAt)}
                                    </span>
                                    <span className="flex-1 px-2 py-3 text-sm font-normal text-[#1A2B23]">
                                        {row.type === "RECEIVED" ? "INBOUND" : "OUTBOUND"}
                                    </span>
                                    <span className="flex-1 px-2 py-3 text-sm font-normal text-[#1A2B23]">
                                        {row.type === "RECEIVED" ? "+" : ""}
                                        {row.quantityDelta}
                                    </span>
                                    <span className="flex-1 px-2 py-3">
                                        <StatusBadge status={row.type} />
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default InventoryMovement;
