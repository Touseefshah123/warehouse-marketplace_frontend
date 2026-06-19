import apiClient from "../apiClient";
import { handleApiError } from "@/api/api-error";

export interface FetchSellerBookingContractsParams {
    page?: number;
    limit?: number;
    status?: string;
    startDate?: string;
    endDate?: string;
}

interface SelletBookingEntry {
    id: string;
    customer: string;
    storageType: string;
    numberOfPallets: number;
    startDate: string;
    endDate: string;
    durationMonths: number;
    monthlyRevenue: number;
    status: string;
    displayStatus: string;
}

export interface FetchSellerBookingContractsResponse {
    stats: {
        pendingRequests: number;
        activeContracts: number;
        expiringSoon: number;
        monthlyRevenue: number;
    };
    total: number;
    page: number;
    limit: number;
    bookings: SelletBookingEntry[];
}

export const getSellerBookingContractsApi = async (params?: FetchSellerBookingContractsParams) => {
    try {
        const response = await apiClient.get<FetchSellerBookingContractsResponse>("/booking/seller/contracts", { params });
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to fetch booking contracts");
    }
}


export interface SellerBookingContractDetailResponse {
    contractOverview: {
        startDate: string;
        endDate: string;
        durationMonths: number;
        longTermDiscountApplied: number;
    };
    capacityUtilization: {
        totalWarehouseCapacity: number;
        allocated: number;
        currentlyUsed: number;
        availableWithinBooking: number;
    };
    summary: {
        storageType: string;
        status: string;
        displayStatus: string;
        warehouseName: string;
    };
    quickStats: {
        capacity: number;
        monthlyCost: number;
        startDate: string;
        endDate: string;
        contractDuration: number;
        utilization: number;
    };
}

export const getSellerBookingContractDetailsApi = async (bookingId: string) => {
    try {
        const response = await apiClient.get<SellerBookingContractDetailResponse>(`/booking/seller/contracts/${bookingId}`);
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to fetch booking contract detail");
    }
}


export interface SellerBookingContractDownloadResponse {
    csv: string;
}

export const getSellerBookingContractDownloadApi = async (bookingId: string) => {
    try {
        const response = await apiClient.get(
            `/booking/seller/contracts/${bookingId}/download`,
            {
                responseType: 'blob',
                headers: {
                    'Accept': 'text/csv',
                }
            }
        );


        // Check if blob is empty
        if (response.data.size === 0) {
            throw new Error("Received empty blob from server");
        }

        // Check if the blob is actually an error response (if backend returns JSON error)
        if (response.data.type === 'application/json') {
            const text = await response.data.text();
            const errorData = JSON.parse(text);
            throw {
                status: errorData.status || 404,
                message: errorData.message || "Failed to download booking contract",
                errorCode: errorData.error_code,
            };
        }

        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to download booking contract");
    }
};


export interface SellerBookingContractActivityTimelineResponse {
    date: string;
    event: string;
}

export const getSellerBookingContractActivityTimelineApi = async (bookingId: string) => {
    try {
        const response = await apiClient.get<SellerBookingContractActivityTimelineResponse[]>(`/booking/seller/contracts/${bookingId}/activity-timeline`);
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to get booking contract activity timeline");
    }
}


export interface SellerBookingBillingOverviewResponse {
    total: number;
    page: number;
    limit: number;
    invoices: {
        paidAt: string;
        invoiceNumber: string;
        amount: number;
        status: string;
    }[];
}

export interface SellerTerminateBookingPayload {
    bookingId: string;
}

export interface SellerTerminateBookingResponse {
    bookingId: string;
    status: string;
}

export const terminateSellerBookingApi = async (payload: SellerTerminateBookingPayload): Promise<SellerTerminateBookingResponse> => {
    try {
        const response = await apiClient.post<SellerTerminateBookingResponse>("/booking/seller/terminate-booking", payload);
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to terminate booking");
    }
};


export const getSellerBookingBillingOverviewApi = async (bookingId: string, params?: { page?: number; limit?: number }) => {
    try {
        const response = await apiClient.get<SellerBookingBillingOverviewResponse>(`/finance/seller/billing-overview/${bookingId}`, { params });
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to get seller booking billing overview");
    }
}





// get
// /finance/seller
// Get seller finance list


// Returns finance stats (this month revenue, pending payout, platform commission, last payout date) and paginated monthly earnings history for the authenticated seller.

// Parameters
// Try it out
// Name	Description
// page
// number
// (query)
// Default value : 1

// 1
// limit
// number
// (query)
// Default value : 10

// 10
// status
// string
// (query)
// Available values : INCOMPLETE, UPCOMING, IN_PROGRESS, COMPLETED, CANCELLED, REJECTED


// INCOMPLETE
// startDate
// string
// (query)
// Filter bookings starting on or after this date

// 2026-01-01
// endDate
// string
// (query)
// Filter bookings ending on or before this date

// 2026-12-31
// Responses
// Code	Description	Links
// 200
// Media type

// application/json
// Controls Accept header.
// Example Value
// Schema
// {
//   "stats": {
//     "thisMonthRevenue": 142500,
//     "pendingPayout": 38200,
//     "platformCommission": 8550,
//     "lastPayoutDate": "2026-01-28T00:00:00.000Z"
//   },
//   "total": 9,
//   "page": 1,
//   "limit": 10,
//   "payouts": [
//     {
//       "periodKey": "2026-01-01",
//       "periodStart": "2026-01-01",
//       "periodEnd": "2026-01-31",
//       "grossRevenue": 142500,
//       "commission": 8550,
//       "netEarnings": 133950,
//       "payoutDate": "2026-02-01T00:00:00.000Z",
//       "status": "PAID"
//     }
//   ]
// }