import OperationsDetailsView_Customer from "@/components/use-case/main/Customer/Views/OperationsDetailsView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";

const OperationDetailPage = () => {
    return (
        <FadeIntoView>
            <OperationsDetailsView_Customer />
        </FadeIntoView>
    );
};

export default OperationDetailPage;
