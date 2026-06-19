import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";
export interface VerificationPoint {
  month: string;
  verifiedUsers: number;
}

export interface RevenueByMonthPoint {
  month: string;
  sellerCommission: number;
  buyerCommission: number;
  total: number;
}
export interface AdminDashboardMetrics {
  totalUsers: number;
  deltaUsersToday: number;
  totalWarehouses: number;
  totalCustomers: number;
  verifiedTransporters: number;
  monthlyRevenue: number;
  currency: string;
  deltaRevenue: number;
  deltaWarehouses: number;
  deltaCustomers: number;
}

export interface UserGrowthPoint {
  month: string;
  businesses: number;
  individuals: number;
  warehouses: number;
  transporters: number;
}
export interface UserDistributionItem {
  name: "Businesses" | "Individuals" | "Warehouses" | "Transporters";
  value: number;
}

export interface UserGrowthData {
  period: string;
  totals: {
    businesses: number;
    individuals: number;
    warehouses: number;
    transporters: number;
  };
  points: UserGrowthPoint[];
}
export interface AdminDashboardData {
  metrics: AdminDashboardMetrics;
  userGrowth: UserGrowthData;
  /** Not sent by the backend yet — derive distribution from userGrowth.totals */
  userDistribution?: UserDistributionItem[];
  revenueByMonth: RevenueByMonthPoint[];
  userVerifications: VerificationPoint[];
}
export const fetchAdminDashboardApi = async (): Promise<AdminDashboardData> => {
  try {
    const { data } = await apiClient.get<{
      success: boolean;
      statusCode: number;
      data: AdminDashboardData;
    }>("/admin/dashboard");
    return data.data;
  } catch (error) {
    return handleApiError(error, "Failed to fetch dashboard");
  }
};
