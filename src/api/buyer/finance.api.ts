import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export enum InvoiceStatus {
  UPCOMING = "UPCOMING",
  DUE = "DUE",
  PAID = "PAID",
  OVERDUE = "OVERDUE",
  FAILED = "FAILED",
}

export interface FinanceStats {
  thisMonthSpend: number;
  outstandingBalance: number;
  invoicesIssued: number;
  nextBillingDate: string;
}

export interface Invoice {
  invoiceId: string;
  invoiceNumber: string;
  warehouse: string;
  billingPeriodStart: string;
  billingPeriodEnd: string;
  amount: number;
  paymentMethod: string;
  status: InvoiceStatus;
  frequency: string;
  date: string;
}

export interface FetchFinanceResponse {
  stats: FinanceStats;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  invoices: Invoice[];
}

export interface FetchFinanceParams {
  page?: number;
  limit?: number;
  status?: InvoiceStatus;
  startDate?: string;
  endDate?: string;
}

export interface InvoiceDetail {
  billingBreakdown: {
    storageCharges: number;
    handlingFees: number;
    totalPaid: number;
  };
  paymentInformation: {
    paymentMethod: string;
    maskedCard: string;
    transactionId: string;
    paymentStatus: string;
  };
  summary: {
    invoiceNumber: string;
    warehouse: string;
    status: string;
  };
  quickInfo: {
    billingPeriodStart: string;
    billingPeriodEnd: string;
    amount: number;
    paymentDate: string;
  };
}
export interface InvoiceHistoryItem {
  paidAt: string;
  amount: number;
  status: InvoiceStatus;
}

export interface FetchInvoiceHistoryResponse {
  total: number;
  page: number;
  limit: number;
  invoices: InvoiceHistoryItem[];
}

export const fetchBuyerFinanceApi = async (
  params?: FetchFinanceParams,
): Promise<FetchFinanceResponse> => {
  try {
    const { data } = await apiClient.get<FetchFinanceResponse>(
      "/finance/buyer",
      { params },
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch finance data");
  }
};
export const fetchInvoiceDetailApi = async (
  invoiceId: string,
): Promise<InvoiceDetail> => {
  try {
    const { data } = await apiClient.get<InvoiceDetail>(
      `/finance/buyer/invoices/${invoiceId}`,
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch invoice detail");
  }
};
export const fetchInvoiceHistoryApi = async (
  invoiceId: string,
  page = 1,
): Promise<FetchInvoiceHistoryResponse> => {
  try {
    const { data } = await apiClient.get<FetchInvoiceHistoryResponse>(
      `/finance/buyer/invoices/${invoiceId}/history`,
      { params: { page, limit: 10 } },
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch invoice history");
  }
};
export const downloadStatementApi = async (): Promise<Blob> => {
  try {
    const response = await apiClient.get(`/finance/statement/download`, {
      responseType: "blob",
    });
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to download contract");
  }
};
