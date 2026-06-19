import { Step1_IndivisualRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";


export default async function Page() {
    const { userId } = await auth();

    // ❌ If user is logged in → block access
    if (userId) {
        redirect("/"); // or dashboard
    }

    return (
        <FadeIntoView>
            <Step1_IndivisualRegistration />
        </FadeIntoView>
    )
}
