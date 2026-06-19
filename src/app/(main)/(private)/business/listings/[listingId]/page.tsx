import ListingDetailsView_Business from "@/components/use-case/main/Business/Views/ListingDetailsView_Business";
import { FadeIntoView } from "@/lib/imports/wrappers";

const BookingDetailPage = async ({
    params,
}: {
    params: Promise<{ listingId: string }>;
}) => {
    const { listingId } = await params;
    return (
        <FadeIntoView>
            <ListingDetailsView_Business listingId={listingId} />
        </FadeIntoView>
    );
};

export default BookingDetailPage;
