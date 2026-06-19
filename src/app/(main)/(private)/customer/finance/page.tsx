import FinanceView_Customer from "@/components/use-case/main/Customer/Views/FinanceView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";
import React from "react";

const FinancePage = () => {
  return (
    <FadeIntoView>
      <FinanceView_Customer />
    </FadeIntoView>
  );
};

export default FinancePage;
