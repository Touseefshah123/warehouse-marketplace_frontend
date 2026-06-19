import OperationsView_Customer from "@/components/use-case/main/Customer/Views/OperationsView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";

const OperationsPage = () => {
    return (
        <FadeIntoView>
            <OperationsView_Customer />
        </FadeIntoView>
    )
};

export default OperationsPage;
