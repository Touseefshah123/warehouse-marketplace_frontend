import BookingView_Business from "@/components/use-case/main/Business/Views/BookingView_Business";
import { FadeIntoView } from "@/lib/imports/wrappers";

const BookingsPage = () => {
    return (
        <FadeIntoView>
            <BookingView_Business />
        </FadeIntoView>
    );
};

export default BookingsPage;
