import apiClient from "../apiClient";

export type RegistrationType = "INDIVIDUAL" | "BUSINESS" | "SELLER";

export type IndividualSignupPayload = {
    fName: string;
    lName: string;
    email: string;
    password: string;
    termsAccepted: boolean;
    type: "SAUDI_CITIZEN" | "BUSINESS_VISA" | "IQAMA_HOLDER";
    verifiedById: string | null;
    isVerified: boolean;
};

export interface UserStatusResponse {
    clerkUserId: string;
    fName: string;
    lName: string;
    email: string;
    role: string;
    type: string;
    isVerified: boolean;
    isProfileComplete: boolean;
    onboardingStep: number;
    onboardingType: string;
}

export const registerUser = async <T>(
    payload: T,
    registrationType: RegistrationType
) => {
    const response = await apiClient.post(
        `/auth/signup/${registrationType}`,
        payload
    );

    return response.data;
};

export const getAuthStatusApi = async (): Promise<UserStatusResponse> => {
    const response = await apiClient.get(
        "/users/auth/status"
    );

    return response.data;
};

export const getUserRoleApi = async (): Promise<string> => {
    const response = await apiClient.get(
        "/users/role"
    );

    return response.data;
};

export const loginUser = async (
    payload: {
        email: string;
        password: string;
    }
) => {
    const response = await apiClient.post(
        "/auth/login",
        payload
    );

    return response.data;
};