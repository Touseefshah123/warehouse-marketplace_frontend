import InsightsView_Customer from "@/components/use-case/main/Customer/Views/InsightsView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";
import React from "react";

const InsightsPage = () => {
  return (
    <FadeIntoView>
      <InsightsView_Customer />
    </FadeIntoView>
  )
};

export default InsightsPage;
