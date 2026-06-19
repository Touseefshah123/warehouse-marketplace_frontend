
import ListingView_Business from "@/components/use-case/main/Business/Views/ListingView_Business";
import { FadeIntoView } from "@/lib/imports/wrappers";

const ListingsPage_Business = () => {
  return (
    <FadeIntoView>
      <ListingView_Business />
    </FadeIntoView>
  );
};

export default ListingsPage_Business;

