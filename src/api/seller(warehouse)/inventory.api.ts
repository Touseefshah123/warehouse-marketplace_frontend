import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

// ─── Params ───────────────────────────────────────────────────────────────────
export interface GetSellerInventoryParams {
    page?: number;
    limit?: number;
    startDate?: string;
}

// ─── Shared models ──────────────────────────────────────────────────────────────
export interface SellerInventoryStats {
    totalAllocatedPallets: number;
    totalStoredPallets: number;
    totalActiveBookings: number;
    totalCustomers: number;
}

export interface InventoryItem {
    inventoryId: string;
    bookingId: string;
    customer: string;
    warehouse: {
        name: string;
        location: string;
    };
    storageType: string;
    allocatedPallets: number;
    storedPallets: number;
    zone: string | null;
    bookingPeriod: {
        startDate: string;
        endDate: string;
    };
    bookingStatus: string;
    lastActivity: string;
}

export interface InventoryMovement {
    reference: string;
    date: string;
    type: string;
    quantity: string;
    status: string;
}

// ─── Responses ──────────────────────────────────────────────────────────────────
export interface SellerInventoryResponse {
    stats: SellerInventoryStats;
    items: InventoryItem[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface SellerInventoryDetailResponse {
    inventoryId: string;
    bookingId: string;
    customer: string;
    warehouse: {
        name: string;
        location: string;
        zone: string | null;
        rackPosition: string | null;
    };
    storageType: string;
    skuReferenceNumber: string | null;
    allocatedPallets: number;
    storedPallets: number;
    bookingPeriod: {
        startDate: string;
        endDate: string;
    };
    bookingStatus: string;
    inventoryStatus: string;
    stockStatus: string;
    lastActivity: string;
    movements: InventoryMovement[];
}

// ─── Query builders ─────────────────────────────────────────────────────────────
const buildSellerInventoryQuery = (params: GetSellerInventoryParams) => ({
    page: params.page ?? 1,
    limit: params.limit ?? 10,
    ...(params.startDate && { startDate: params.startDate }),
});

// ─── API ────────────────────────────────────────────────────────────────────────
export const getSellerInventoriesApi = async (
    params: GetSellerInventoryParams = {},
): Promise<SellerInventoryResponse> => {
    try {
        const response = await apiClient.get<SellerInventoryResponse>(
            "/inventory/seller_inventory",
            { params: buildSellerInventoryQuery(params) },
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to fetch seller inventory");
    }
};

export const getSellerInventoryDetailsApi = async (
    id: string,
): Promise<SellerInventoryDetailResponse> => {
    try {
        const response = await apiClient.get<SellerInventoryDetailResponse>(
            `/inventory/seller_inventory/${id}`,
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to fetch seller inventory details");
    }
};
