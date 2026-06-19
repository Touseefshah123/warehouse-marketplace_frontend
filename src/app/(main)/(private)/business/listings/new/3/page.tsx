import Step3_CapacityAndAvailability from "@/components/use-case/main/Business/Listings/Step3_CapacityAndAvailability";
import React from "react";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
  return (
    <FadeIntoView>
      <Step3_CapacityAndAvailability />
    </FadeIntoView>
  );
};

export default page;
