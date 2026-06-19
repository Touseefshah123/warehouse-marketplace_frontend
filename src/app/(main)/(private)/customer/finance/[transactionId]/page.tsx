import FinanceDetailsView_Customer from "@/components/use-case/main/Customer/Views/FinanceDetailsView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";
import React from "react";

const FinanceDetailPage = async ({
  params,
}: {
  params: Promise<{ transactionId: string }>;
}) => {
  const { transactionId } = await params;
  return (
    <FadeIntoView>
      <FinanceDetailsView_Customer transactionId={transactionId} />
    </FadeIntoView>
  );
};

export default FinanceDetailPage;
