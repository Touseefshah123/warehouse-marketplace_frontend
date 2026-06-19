import { useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import {
  fetchAdminDashboardApi,
  type AdminDashboardData,
} from "@/api/admin/dashboard.api";
export const adminDashboardKeys = {
  all: ["admin-dashboard"] as const,
  detail: () => [...adminDashboardKeys.all, "detail"] as const,
};
export const useAdminDashboard = () =>
  useQuery<AdminDashboardData, ApiError>({
    queryKey: adminDashboardKeys.detail(),
    queryFn: fetchAdminDashboardApi,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
