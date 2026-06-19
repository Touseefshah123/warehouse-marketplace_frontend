import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialFormData as initialWarehouseData, WarehouseFormData } from "@/types/warehouse";
import { initialFormData as initialIndividualData, IndividualFormData } from "@/types/auth";
import { RootState } from "../../store";

export type RegistrationType = "individual" | "business" | "warehouse";

// ─── Business Form Data ────────────────────────────────────────────────────────

export interface BusinessFormData {
  step1: {
    firstName: string;
    lastName: string;
    legalStatus: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
  };
  step2: {
    businessName: string;
    registrationNumber: string;
    vatNumber: string;
    businessType: string;
    country: string;
    website: string;
  };
  step3: {
    storageType: string;
    storageVolume: string;
    preferredCity: string;
  };
  step4: {
    teamMembers: string[];
  };
  step5: {
    citizenId: string;
    iqamaId: string;
    passportNumber: string;
    visaNumber: string;
  };
}

const initialBusinessData: BusinessFormData = {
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
    businessName: "",
    registrationNumber: "",
    vatNumber: "",
    businessType: "",
    country: "",
    website: "",
  },
  step3: {
    storageType: "",
    storageVolume: "",
    preferredCity: "",
  },
  step4: {
    teamMembers: ["", ""],
  },
  step5: {
    citizenId: "",
    iqamaId: "",
    passportNumber: "",
    visaNumber: "",
  },
};

// ─── State ────────────────────────────────────────────────────────────────────

interface RegistrationState {
  registrationType: RegistrationType | null;
  currentStep: number;
  completedSteps: number[];
  formData: {
    individual: IndividualFormData;
    business: BusinessFormData;
    warehouse: WarehouseFormData;
  };
}

const initialState: RegistrationState = {
  registrationType: null,
  currentStep: 1,
  completedSteps: [],
  formData: {
    individual: initialIndividualData,
    business: initialBusinessData,
    warehouse: initialWarehouseData,
  },
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const registrationSlice = createSlice({
  name: "registration",
  initialState,
  reducers: {
    setRegistrationType: (state, action: PayloadAction<RegistrationType>) => {
      state.registrationType = action.payload;
      state.currentStep = 1;
      state.completedSteps = [];
    },
    updateStepData: (
      state,
      action: PayloadAction<{
        type: RegistrationType;
        step: string;
        data: any;
      }>
    ) => {
      const { type, step, data } = action.payload;
      if (state.formData[type]) {
        (state.formData[type] as any)[step] = {
          ...(state.formData[type] as any)[step],
          ...data,
        };
      }
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    completeStep: (state, action: PayloadAction<number>) => {
      if (!state.completedSteps.includes(action.payload)) {
        state.completedSteps.push(action.payload);
      }
    },
    resetRegistration: () => initialState,
  },
});

export const {
  setRegistrationType,
  updateStepData,
  setStep,
  completeStep,
  resetRegistration,
} = registrationSlice.actions;

export const selectRegistration = (state: RootState) => state.registration;
export const selectCurrentFormData = (state: RootState) => {
  const { registrationType, formData } = state.registration;
  if (!registrationType) return null;
  return formData[registrationType];
};

export default registrationSlice.reducer;
