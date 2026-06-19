import BookingDetailsView_Business from '@/components/use-case/main/Business/Views/BookingDetailsView_Business'
import { FadeIntoView } from '@/lib/imports/wrappers'

const BookingDetailsPage_Business = () => {
    return (
        <FadeIntoView>
            <BookingDetailsView_Business />
        </FadeIntoView>
    )
}

export default BookingDetailsPage_Business