import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export type WarehouseVerification = "Verified" | "Pending";
export type WarehouseStatus = "Active" | "Inactive";

export interface AdminWarehouse {
  id: string;
  name: string;
  city: string;
  types: string[];
  listings: number;
  /** occupancy percentage, e.g. 82.5 */
  occupancy: number;
  verification: WarehouseVerification;
  status: WarehouseStatus;
}

export interface WarehouseStats {
  totalWarehouses: number;
  verifiedWarehouses: number;
  activeListings: number;
  totalCapacity: number;
  averageOccupancy: number;
}

export interface WarehouseMeta {
  hasNext: boolean;
  page: number;
  limit: number;
  total: number;
}

export interface AdminWarehouseData {
  stats: WarehouseStats;
  warehouses: AdminWarehouse[];
}

export type WarehouseStatusParam = "ACTIVE" | "INACTIVE";

export interface AdminWarehouseParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  verified?: "true" | "false";
  status?: WarehouseStatusParam;
}

export interface AdminWarehouseResponse {
  data: AdminWarehouseData;
  meta: WarehouseMeta;
}

export const getAdminWarehousesApi = async (
  params: AdminWarehouseParams = {},
): Promise<AdminWarehouseResponse> => {
  try {
    const { data } = await apiClient.get<{
      success: boolean;
      statusCode: number;
      data: AdminWarehouseData;
      meta: WarehouseMeta;
    }>("/admin/warehouses", { params });

    return { data: data.data, meta: data.meta };
  } catch (error) {
    return handleApiError(error, "Failed to fetch warehouses");
  }
};
