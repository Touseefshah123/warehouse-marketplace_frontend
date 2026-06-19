import InventoryDetailsView_Customer from "@/components/use-case/main/Customer/Views/InventoryDetailsView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";

const InventoryDetailPage = async ({
  params,
}: {
  params: Promise<{ itemId: string }>;
}) => {
  const { itemId } = await params;
  return (
    <FadeIntoView>
      <InventoryDetailsView_Customer inventoryId={itemId} />
    </FadeIntoView>
  );
};

export default InventoryDetailPage;
