"use client";

import { createContext, useContext, useState } from "react";
import type { PropsWithChildren } from "react";

type RegistrationType = "individual" | "business" | "warehouse";

interface RegistrationState {
  type: RegistrationType | null;
  formData: any;
  setType: (type: RegistrationType) => void;
  updateForm: (data: any) => void;
}

const RegistrationContext = createContext<RegistrationState | null>(null);

export function RegistrationProvider({ children }: PropsWithChildren) {
  const [type, setType] = useState<RegistrationType | null>(null);
  const [formData, setFormData] = useState({});

  const updateForm = (data: any) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  return (
    <RegistrationContext.Provider
      value={{ type, formData, setType, updateForm }}
    >
      {children}
    </RegistrationContext.Provider>
  );
}

export const useRegistration = () => {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error("Must use inside provider");
  return ctx;
};
