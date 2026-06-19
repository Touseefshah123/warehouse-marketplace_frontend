import FinanceView_Business from "@/components/use-case/main/Business/Views/FinanceView_Business";
import { FadeIntoView } from "@/lib/imports/wrappers";

const FinancePage_Business = () => {
  return (
    <FadeIntoView>
      <FinanceView_Business />
    </FadeIntoView>
  )
};

export default FinancePage_Business;
