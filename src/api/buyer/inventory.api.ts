import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";
import { BookingStatus } from "./booking.api";

export type InventoryStatus = "NORMAL" | "EXPIRED" | "EXPIRING" | "LOW_STOCK" | "PENDING";
export type InventoryUserType = "buyer" | "seller";
export type InventoryStorageType = "DRY" | "COOL" | "FROZEN" | "AC";

export interface InventoryWarehouse {
  name: string;
  location: string;
}

export interface InventoryBookingPeriod {
  startDate: string;
  endDate: string;
}

export interface InventoryItem {
  inventoryId: string;
  bookingId: string;
  warehouse: InventoryWarehouse;
  storageType: InventoryStorageType;
  allocatedPallets: number;
  storedPallets: number;
  bookingPeriod: InventoryBookingPeriod;
  bookingStatus: string;
  inventoryStatus: string;
  stockStatus: InventoryStatus;
  lastUpdate: string;
}

export interface InventoryMeta {
  total: number;
  totalUnitsStored?: number;
  totalWarehouses?: number;
  expiringBatchesCount?: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FetchInventoryResponse extends InventoryMeta {
  items: InventoryItem[];
}

export interface FetchInventoryParams {
  page?: number;
  limit?: number;
  status?: InventoryStatus;
  userType?: InventoryUserType;
  startDate?: string;
  endDate?: string;
}

export const fetchInventoryApi = async (
  params?: FetchInventoryParams,
): Promise<FetchInventoryResponse> => {
  try {
    const { data } = await apiClient.get<FetchInventoryResponse>("/inventory", {
      params,
    });
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch inventory");
  }
};
export interface InventoryDetailWarehouse {
  name: string;
  location: string;
  zone: string | null;
  rackPosition: string | null;
}

export interface InventoryDetail {
  inventoryId: string;
  bookingId: string;
  warehouse: InventoryDetailWarehouse;
  storageType: InventoryStorageType;
  skuReferenceNumber: string | null;
  allocatedPallets: number;
  storedPallets: number;
  bookingPeriod: InventoryBookingPeriod;
  bookingStatus: string;
  inventoryStatus: string;
  stockStatus: InventoryStatus;
  lastUpdate: string;
  movements: InventoryMovementItem[];
}

// {
//     "inventoryId": "f3c8a705-b315-4ebf-a85c-14bb2e780113",
//     "bookingId": "8300a674-013d-44d8-80a2-26e300bf4e5a",
//     "warehouse": {
//         "name": "Madinah Central Storage Hub",
//         "location": "King Abdulaziz Road, Industrial District, Medina, 42351, Saudi Arabia",
//         "zone": null,
//         "rackPosition": null
//     },
//     "storageType": "DRY",
//     "skuReferenceNumber": null,
//     "allocatedPallets": 20,
//     "storedPallets": 10,
//     "bookingPeriod": {
//         "startDate": "2026-05-14",
//         "endDate": "2026-07-14"
//     },
//     "bookingStatus": "IN_PROGRESS",
//     "inventoryStatus": "PENDING",
//     "stockStatus": "NORMAL",
//     "lastUpdate": "2026-06-04T06:28:34.899Z",
//     "movements": [
//         {
//             "id": "7c6f24d4-c2a3-42da-9127-e0a8fcc8531f",
//             "type": "RECEIVED",
//             "quantityDelta": 5,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": null
//         },
//         {
//             "id": "c6fae996-04ff-401d-82f4-4fb232b494c8",
//             "type": "RECEIVED",
//             "quantityDelta": 1,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": null
//         },
//         {
//             "id": "fc671dc9-9320-45ef-a3a0-5ce49976bd67",
//             "type": "RECEIVED",
//             "quantityDelta": 5,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": null
//         },
//         {
//             "id": "6651ad42-3716-41c9-a4d1-ea15440fe91d",
//             "type": "DISPATCHED",
//             "quantityDelta": -1,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": null
//         },
//         {
//             "id": "c3f2d1fb-f395-47a0-8252-4ca8f91ac0bd",
//             "type": "DISPATCHED",
//             "quantityDelta": -1,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": null
//         },
//         {
//             "id": "91a5dc16-5736-4a34-81dc-5c1142774d1d",
//             "type": "DISPATCHED",
//             "quantityDelta": -1,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": null
//         },
//         {
//             "id": "a0e81b99-d684-4a6c-87ec-387b0fa1666d",
//             "type": "RECEIVED",
//             "quantityDelta": 2,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": "2026-06-08T09:37:24.406Z"
//         },
//         {
//             "id": "cb3d8bdd-206f-42fa-9b32-89ad38dafe50",
//             "type": "DISPATCHED",
//             "quantityDelta": -1,
//             "inventoryCategory": null,
//             "batchNumber": null,
//             "expiryDate": null,
//             "specialInstructions": null,
//             "occurredAt": "2026-06-08T11:45:50.178Z"
//         }
//     ]
// }

export const fetchInventoryByIdApi = async (
  id: string,
): Promise<InventoryDetail> => {
  try {
    const { data } = await apiClient.get<InventoryDetail>(`/inventory/${id}`);
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch inventory detail");
  }
};

export type MovementType = "INBOUND" | "OUTBOUND";
export type MovementStatus = "RECEIVED" | "DISPATCHED";

export interface InventoryMovementItem {
    id: string;
    type: MovementStatus;
    quantityDelta: number;
    inventoryCategory: string;
    batchNumber: string;
    expiryDate: string;
    specialInstructions: string;
    occurredAt: string;
}

export interface InventoryMovementsMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface InventoryMovementsResponse extends InventoryMovementsMeta {
  bookingId: string;
  movements: InventoryMovementItem[];
}

export interface FetchMovementsParams {
  page?: number;
  limit?: number;
  startDate?: string;
  userType?: InventoryUserType;
}

export const fetchInventoryMovementsApi = async (
  bookingId: string,
  params?: FetchMovementsParams,
): Promise<InventoryMovementsResponse> => {
  try {
    const { data } = await apiClient.get<InventoryMovementsResponse>(
      `/inventory/movements/${bookingId}`,
      { params },
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch inventory movements");
  }
};

export const downloadInventoryReportApi = async (
  bookingId: string,
): Promise<Blob> => {
  try {
    const { data } = await apiClient.get<Blob>(
      `/inventory/report/${bookingId}`,
      { responseType: "blob" },
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to download inventory report");
  }
};
