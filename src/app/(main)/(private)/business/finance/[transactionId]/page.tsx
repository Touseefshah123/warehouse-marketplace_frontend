import { FadeIntoView } from '@/lib/imports/wrappers'
import FinanceDetailsView_Business from '@/components/use-case/main/Business/Views/FinanceDetailsView_Business'

const FinanceTransactionDetailsPage_Business = () => {
    return (
        <FadeIntoView>
            <FinanceDetailsView_Business />
        </FadeIntoView>
    )
}

export default FinanceTransactionDetailsPage_Business