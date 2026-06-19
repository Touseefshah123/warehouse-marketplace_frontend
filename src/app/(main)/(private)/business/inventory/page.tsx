import InventoryView_Business from "@/components/use-case/main/Business/Views/InventoryView_Business";
import { FadeIntoView } from "@/lib/imports/wrappers";

const InventoryPage = () => {
    return (
        <FadeIntoView>
            <InventoryView_Business />
        </FadeIntoView>
    );
};

export default InventoryPage;
