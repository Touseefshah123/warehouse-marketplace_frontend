import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export type VerificationStatus =
  | "Pending"
  | "Verified"
  | "Not Verified"
  | "Rejected";
export type VerificationStatusParam = "PENDING" | "VERIFIED" | "NOT_VERIFIED";
export type VerificationUserRole = "ADMIN" | "BUYER" | "SELLER";

export interface VerificationUser {
  id: string;
  name: string;
  email: string;
  role: VerificationUserRole;
  type: string | null;
  status: VerificationStatus;
  submittedAt: string;
}

export interface VerificationStats {
  totalPending: number;
  verifiedToday: number;
}

export interface VerificationMeta {
  hasNext: boolean;
  page: number;
  limit: number;
  total: number;
}

export interface AdminVerificationData {
  stats: VerificationStats;
  users: VerificationUser[];
}

export interface AdminVerificationParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  userType?: string;
  status?: VerificationStatusParam;
}

export interface AdminVerificationResponse {
  data: AdminVerificationData;
  meta: VerificationMeta;
}

export const getAdminVerificationsApi = async (
  params: AdminVerificationParams = {},
): Promise<AdminVerificationResponse> => {
  try {
    const { data } = await apiClient.get<{
      success: boolean;
      statusCode: number;
      data: AdminVerificationData;
      meta: VerificationMeta;
    }>("/admin/verifications", { params });

    return { data: data.data, meta: data.meta };
  } catch (error) {
    return handleApiError(error, "Failed to fetch verifications");
  }
};

export interface VerificationManagerDetails {
  name: string;
  type: string;
  email: string;
  commercialRegNumber: string;
}

export interface VerificationBusinessInfo {
  legalName: string;
  businessType: string;
  countryOfReg: string;
  website: string;
}

export interface VerificationDetailSummary {
  submittedAt: string;
  type: string;
  status: VerificationStatus;
  rejectionReason: string | null;
}

export interface VerificationIqamaDoc {
  imageUrl: string | null;
  iqamaNumber?: string;
  fullName?: string;
  dateOfBirth?: string;
  submittedAt: string;
  expiryDate?: string;
}

export interface VerificationCitizenDoc {
  imageUrl: string | null;
  citizenId: string;
  submittedAt: string;
}

export interface VerificationVisaDoc {
  passportImageUrl: string | null;
  visaImageUrl: string | null;
  passportNumber: string;
  visaNumber: number;
  submittedAt: string;
}

export interface VerificationTradeLicenseDoc {
  imageUrl: string | null;
  submittedAt: string;
}

export interface VerificationDocuments {
  iqama: VerificationIqamaDoc | null;
  citizen: VerificationCitizenDoc | null;
  visa: VerificationVisaDoc | null;
  tradeLicense: VerificationTradeLicenseDoc | null;
  insurance: Record<string, unknown> | null;
  commercialReg: Record<string, unknown> | null;
}

export interface VerificationQuickStats {
  allocated: number;
  currentlyUsed: number;
  availableWithinBooking: number;
}

export interface VerificationDetailData {
  id: string;
  name: string;
  email: string;
  role: string;
  summary: VerificationDetailSummary;
  managerDetails: VerificationManagerDetails | null;
  businessInfo: VerificationBusinessInfo | null;
  documents: VerificationDocuments;
  quickStats: VerificationQuickStats | null;
}

export const getVerificationDetailApi = async (
  id: string,
): Promise<VerificationDetailData> => {
  try {
    const { data } = await apiClient.get<
      | { success: boolean; data: VerificationDetailData }
      | VerificationDetailData
    >(`/admin/verifications/${id}`);

    const wrapped = data as {
      success?: boolean;
      data?: VerificationDetailData;
    };
    return wrapped.data ?? (data as VerificationDetailData);
  } catch (error) {
    return handleApiError(error, "Failed to fetch verification detail");
  }
};

export interface VerifyUserPayload {
  userId: string;
  isVerified: boolean;
  rejectionReason?: string;
}

export const verifyUserApi = async (
  payload: VerifyUserPayload,
): Promise<void> => {
  try {
    await apiClient.post("/admin/verify-users", payload);
  } catch (error) {
    return handleApiError(error, "Failed to verify user");
  }
};
