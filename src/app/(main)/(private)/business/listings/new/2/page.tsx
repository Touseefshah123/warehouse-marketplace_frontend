import Step1_LocationSelection from "@/components/use-case/main/Business/Listings/Step1_LoactionSelection";
import Step2_StorageDetails from "@/components/use-case/main/Business/Listings/Step2_StorageDetails";
import React from "react";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
  return (
    <FadeIntoView>
      <Step2_StorageDetails />
    </FadeIntoView>
  );
};

export default page;
