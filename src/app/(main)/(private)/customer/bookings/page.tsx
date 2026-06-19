import BookingsView_Customer from "@/components/use-case/main/Customer/Views/BookingsView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";

const BookingsPage = () => {
    return (
        <FadeIntoView>
            <BookingsView_Customer />
        </FadeIntoView>
    )
};

export default BookingsPage;
