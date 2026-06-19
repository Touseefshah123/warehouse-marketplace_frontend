import { X_DIMENSIONS } from "@/lib/constants"
import { Step5_PaymentsAndBillings, WarehouseSummary_Booking } from "@/lib/imports/components"
import { FadeIntoView } from "@/lib/imports/wrappers"

const page = () => {
    return (
        <>
            <div className={`${X_DIMENSIONS} pt-8 space-y-4`}>
                <div className="flex gap-6 flex-col-reverse lg:flex-row p-4">
                    {/* <!-- FORM - Left Content --> */}
                    <Step5_PaymentsAndBillings />

                    <FadeIntoView>
                        <WarehouseSummary_Booking />
                    </FadeIntoView>
                </div>
            </div>
        </>
    )
}

export default page