// types/warehouse.ts

// Stepper
export interface Step {
  id: number;
  label: string;
  completed: boolean;
}

// Left Side Props
export interface SignUpLeftSideProps {
  title: string;
  steps: Step[];
  currentStep: number;
}

// Step 1
export interface ManagerAccountData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

// Step 2
export interface CompanyInfoData {
  legalCompanyName: string;
  companyType: string;
  commercialRegistrationNumber: string;
  vatNumber: string;
  countryOfOperation: string;
  registeredAddress: string;
}

// Step 3
export interface OperatorProfileData {
  operatorType: string;
  yearsInOperation: string;
  numberOfFacilities: string;
}

// Step 4
export interface CapabilitiesData {
  storageTypes: string[];
  servicesOffered: string[];
}

// Step 5
export interface TeamMembersData {
  members: { email: string }[];
}

// Step 6
export interface VerificationData {
  managerNationalId: File | null;
  commercialRegistration: File | null;
  insuranceCertificate: File | null;
  commercialRegistrationNumber: string;
}

// All Form Data
export interface WarehouseFormData {
  step1: ManagerAccountData;
  step2: CompanyInfoData;
  step3: OperatorProfileData;
  step4: CapabilitiesData;
  step5: TeamMembersData;
  step6: VerificationData;
}

// Initial State
export const initialFormData: WarehouseFormData = {
  step1: {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  },
  step2: {
    legalCompanyName: '',
    companyType: '',
    commercialRegistrationNumber: '',
    vatNumber: '',
    countryOfOperation: '',
    registeredAddress: '',
  },
  step3: {
    operatorType: '',
    yearsInOperation: '',
    numberOfFacilities: '',
  },
  step4: {
    storageTypes: [],
    servicesOffered: [],
  },
  step5: {
    members: [{ email: '' }, { email: '' }],
  },
  step6: {
    managerNationalId: null,
    commercialRegistration: null,
    insuranceCertificate: null,
    commercialRegistrationNumber: '',
  },
};

// Input Props
export interface FigmaInputProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  width?: string;
}
export interface backButtonProps {
  data: ManagerAccountData;
  onUpdate: (data: ManagerAccountData) => void;
  onNext: () => void;
  onBack?: () => void;
}

export interface FileUploadInputProps {
  label: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  onRemove: () => void;
}

