import { FadeIntoView } from '@/lib/imports/wrappers'
import OperationDetailsView_Business from '@/components/use-case/main/Business/Views/OperationDetailsView_Business'

const page = () => {
    return (
        <FadeIntoView>
            <OperationDetailsView_Business />
        </FadeIntoView>
    )
}

export default page