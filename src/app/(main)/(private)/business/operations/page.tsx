import OperationsView_Business from "@/components/use-case/main/Business/Views/OperationsView_Business";
import { FadeIntoView } from "@/lib/imports/wrappers";

const OperationsPage_Business = () => {
    return (
        <FadeIntoView>
            <OperationsView_Business />
        </FadeIntoView>
    )
};

export default OperationsPage_Business;
