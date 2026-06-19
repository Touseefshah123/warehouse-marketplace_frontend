import ShipmentHandlingRequestView from "@/components/use-case/main/Customer/Views/ShipmentHandlingRequestView";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    return (
        <FadeIntoView>
            <ShipmentHandlingRequestView />
        </FadeIntoView>
    );
};

export default page;