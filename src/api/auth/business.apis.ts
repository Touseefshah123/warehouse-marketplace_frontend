// /api/auth/business.apis.ts

import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export interface UpdateBusinessInfoPayload {
    legalName: string;
    type: string;
    country: string;
    registrationNumber: string;
    vatNumber: string;
    websiteUrl?: string;
}

export interface BusinessInfoResponse {
    legalName: string;
    type: string;
    country: string;
    registrationNumber: string;
    vatNumber: string;
    websiteUrl?: string;
    businessId: string;
    buyerId: string;
    updatedAt: string;
    onboardingType: "business";
    onboardingStep: number;
    isProfileComplete: boolean;
}

export interface InviteTeamMembersPayload {
    skipped: boolean;
    emails: string[];
}

export interface InviteTeamMembersResponse {
    success: boolean;
    invited: string[];
    failed?: {
        email: string;
        reason: string;
    }[];
    message?: string;
}

export const updateBusinessInfoApi = async (
    payload: UpdateBusinessInfoPayload
): Promise<BusinessInfoResponse> => {
    try {
        const response = await apiClient.put(
            "/buyer/business_info",
            payload
        );

        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to update business information");
    }
};


export const inviteBuyerTeamMembersApi = async (
    payload: InviteTeamMembersPayload
): Promise<InviteTeamMembersResponse> => {
    try {
        const response = await apiClient.post(
            "/buyer/team_members",
            payload
        );

        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to invite team members");
    }
};