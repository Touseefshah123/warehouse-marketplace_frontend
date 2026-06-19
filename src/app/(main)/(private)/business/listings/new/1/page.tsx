import Step1_LocationSelection from "@/components/use-case/main/Business/Listings/Step1_LoactionSelection";
import React from "react";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
  return (
    <FadeIntoView>
      <Step1_LocationSelection />
    </FadeIntoView>
  );
};

export default page;
