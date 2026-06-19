import BookingsDetailsView_Customer from "@/components/use-case/main/Customer/Views/BookingsDetailsView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";

const BookingDetailPage = async ({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) => {
  const { bookingId } = await params;
  return (
    <FadeIntoView>
      <BookingsDetailsView_Customer bookingId={bookingId} />
    </FadeIntoView>
  );
};

export default BookingDetailPage;
