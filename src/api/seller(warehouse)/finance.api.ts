import apiClient from "../apiClient";
import { handleApiError } from "@/api/api-error";


export interface GetSellerFinanceListResponse {
    stats: {
        thisMonthRevenue: number;
        pendingPayout: number;
        platformCommission: number;
        lastPayoutDate: string;
    };
    total: number;
    page: number;
    limit: number;
    payouts: {
        periodKey: string;
        periodStart: string;
        periodEnd: string;
        grossRevenue: number;
        commission: number;
        netEarnings: number;
        payoutDate: string;
        status: string;
    }[];
}


export const getSellerFinanceListApi = async (params?: { page?: number; limit?: number; status?: string; startDate?: string; endDate?: string }) => {
    try {
        const response = await apiClient.get<GetSellerFinanceListResponse>(`/finance/seller`, { params });
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to get seller finance list");
    }
}



export interface GetSellerFinanceRecordDetailResponse {
    revenueBreakdown: {
        storageCharges: number;
        handlingFees: number;
        total: number;
    };
    payoutInformation: {
        payoutDate: string;
        payoutMethod: string;
        transactionId: string;
    };
    summary: {
        invoiceId: string;
        invoiceNumber: string;
        customer: string;
        status: string;
    };
    quickInfo: {
        billingPeriodStart: string;
        billingPeriodEnd: string;
        grossAmount: number;
        commission: number;
        netEarnings: number;
    };
    platformDeductions: {
        commissionRate: number;
        totalCommission: number;
        netTransferAmount: number;
    };
    paymentHistory: {
        period: string;
        amount: number;
        status: string;
    }[];
}

export const getSellerFinanceRecordDetailApi = async (periodStart: string) => {
    try {
        const response = await apiClient.get<GetSellerFinanceRecordDetailResponse>(`/finance/seller/records/${periodStart}`);
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to get seller finance record detail");
    }
}

// get
// /finance/seller/records/{periodStart}
// Get seller finance record detail


// Returns financial record detail for a monthly payout period. Use the periodKey returned by GET /finance/seller, for example 2026-02-01.

// Parameters
// Try it out
// Name	Description
// periodStart *
// string
// (path)
// Monthly period key in YYYY-MM-DD format

// 2026-02-01
// Responses
// Code	Description	Links
// 200
// Media type

// application/json
// Controls Accept header.
// Example Value
// Schema
// {
//   "revenueBreakdown": {
//     "storageCharges": 7200,
//     "handlingFees": 1200,
//     "total": 9200
//   },
//   "payoutInformation": {
//     "payoutDate": "2026-02-28T00:00:00.000Z",
//     "payoutMethod": "Bank Transfer",
//     "transactionId": "TRX-889124"
//   },
//   "summary": {
//     "invoiceId": "9e9274c5-46f3-4788-96df-d9fd20d78193",
//     "invoiceNumber": "INV-2026-014",
//     "customer": "Gulf Trade Ventures LLC",
//     "status": "PAID"
//   },
//   "quickInfo": {
//     "billingPeriodStart": "2026-02-01",
//     "billingPeriodEnd": "2026-02-28",
//     "grossAmount": 9200,
//     "commission": 552,
//     "netEarnings": 8648
//   },
//   "platformDeductions": {
//     "commissionRate": 6,
//     "totalCommission": 552,
//     "netTransferAmount": 8648
//   },
//   "paymentHistory": [
//     {
//       "period": "Feb 2026",
//       "amount": 7200,
//       "status": "PAID"
//     }
//   ]
// }
// No links
// 404
// Finance record not found