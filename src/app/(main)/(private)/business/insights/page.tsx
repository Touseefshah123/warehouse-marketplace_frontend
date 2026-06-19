import InsightsView_Business from "@/components/use-case/main/Business/Views/InsightsView_Business";
import { FadeIntoView } from "@/lib/imports/wrappers";

const InsightsPage_Business = () => {
  return (
    <FadeIntoView>
      <InsightsView_Business />
    </FadeIntoView>
  );
};

export default InsightsPage_Business;
