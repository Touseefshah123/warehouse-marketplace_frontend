import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export type CustomerType = "INDIVIDUAL" | "BUSINESS";
export type CustomerVerification = "Verified" | "Pending" | "Rejected";
export type CustomerStatus = "Active" | "Inactive";
export interface Customer {
  id: string;
  name: string;
  email: string;
  type: CustomerType;
  activeBookings: number;
  activeShipments: number;
  verification: CustomerVerification;
  status: CustomerStatus;
}
export interface CustomerStats {
  totalCustomers: number;
  totalBusiness: number;
  totalIndividual: number;
  activeCustomers: number;
  verifiedAccounts: number;
}
export interface CustomerMeta {
  hasNext: boolean;
  page: number;
  limit: number;
  total: number;
}
export interface AdminCustomerData {
  stats: CustomerStats;
  customers: Customer[];
}

export interface AdminCustomerResponse {
  data: AdminCustomerData;
  meta: CustomerMeta;
}
export type CustomerStatusParam = "ACTIVE" | "INACTIVE";

export interface AdminCustomerParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  verified?: "true" | "false";
  type?: CustomerType;
  status?: CustomerStatusParam;
}
export const fetchAdminCustomersApi = async (
  params: AdminCustomerParams,
): Promise<AdminCustomerResponse> => {
  try {
    const { data } = await apiClient.get<{
      success: boolean;
      statusCode: number;
      data: AdminCustomerData;
      meta: CustomerMeta;
    }>("/admin/customers", { params });

    return { data: data.data, meta: data.meta };
  } catch (error) {
    return handleApiError(error, "Failed to fetch customers");
  }
};
