import InventoryView_Customer from "@/components/use-case/main/Customer/Views/InventoryView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    return (
        <FadeIntoView>
            <InventoryView_Customer />
        </FadeIntoView>
    )
};

export default page;
