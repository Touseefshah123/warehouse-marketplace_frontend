import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  fetchAdminCustomersApi,
  type AdminCustomerResponse,
  type AdminCustomerParams,
} from "@/api/admin/customer.api";
import type { ApiError } from "@/api/api-error";

export const adminCustomerKeys = {
  all: ["admin-customer"] as const,
  lists: () => [...adminCustomerKeys.all, "list"] as const,
  list: (params: AdminCustomerParams) =>
    [...adminCustomerKeys.lists(), params] as const,
};

export const useAdminCustomer = (params: AdminCustomerParams) =>
  useQuery<AdminCustomerResponse, ApiError>({
    queryKey: adminCustomerKeys.list(params),
    queryFn: () => fetchAdminCustomersApi(params),
    placeholderData: keepPreviousData, // keeps previous page visible while next loads
    staleTime: 30_000,
  });
