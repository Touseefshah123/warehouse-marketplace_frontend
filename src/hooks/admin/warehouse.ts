import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  getAdminWarehousesApi,
  type AdminWarehouseResponse,
  type AdminWarehouseParams,
} from "@/api/admin/warehouse.api";
import type { ApiError } from "@/api/api-error";

export const adminWarehouseKeys = {
  all: ["admin-warehouse"] as const,
  lists: () => [...adminWarehouseKeys.all, "list"] as const,
  list: (params: AdminWarehouseParams) =>
    [...adminWarehouseKeys.lists(), params] as const,
};

export const useAdminWarehouses = (params: AdminWarehouseParams = {}) =>
  useQuery<AdminWarehouseResponse, ApiError>({
    queryKey: adminWarehouseKeys.list(params),
    queryFn: () => getAdminWarehousesApi(params),
    placeholderData: keepPreviousData, // keeps previous page visible while next loads
    staleTime: 30_000,
  });
