import { DashboardView_Business } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    return (
        <FadeIntoView>
            <DashboardView_Business />
        </FadeIntoView>
    );
};

export default page;

