
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Step1_BusinessRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";


export default async function Page() {
    const { userId } = await auth();

    // ❌ If user is logged in → block access
    if (userId) {
        redirect("/"); // or dashboard
    }

    return (
        <FadeIntoView>
            <Step1_BusinessRegistration />
        </FadeIntoView>
    )
}

// export default Page