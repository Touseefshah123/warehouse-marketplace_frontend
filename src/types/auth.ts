// ─── Individual Registration ───────────────────────────────────────────────────

// Step 1: Account Details
export interface IndividualStep1Data {
  firstName: string;
  lastName: string;
  legalStatus: "SAUDI_CITIZEN" | "IQAMA_HOLDER" | "BUSINESS_VISA" | "";
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

// Step 2: Storage Preferences
export interface IndividualStep2Data {
  storageType: string;
  storageVolume: string;
  preferredCity: string;
}

// Step 3: Verification (files are not stored in Redux — multipart form sent directly)
export interface IndividualStep3Data {
  citizenId: string;
  iqamaId: string;
  passportNumber: string;
  visaNumber: string;
}

// Full Individual form
export interface IndividualFormData {
  step1: IndividualStep1Data;
  step2: IndividualStep2Data;
  step3: IndividualStep3Data;
}

// Initial form data
export const initialFormData: IndividualFormData = {
  step1: {
    firstName: "",
    lastName: "",
    legalStatus: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  },
  step2: {
    storageType: "",
    storageVolume: "",
    preferredCity: "",
  },
  step3: {
    citizenId: "",
    iqamaId: "",
    passportNumber: "",
    visaNumber: "",
  },
};
