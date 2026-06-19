"use client";

import InventoryDetailsView_Business from '@/components/use-case/main/Business/Views/InventoryDetailsView_Business'
import { FadeIntoView } from '@/lib/imports/wrappers'
import { useParams } from 'next/navigation'

const ListingDetailsPage_Business = () => {
    const params = useParams();
    const id = params?.bookingId?.toString();

    return (
        <FadeIntoView>
            <InventoryDetailsView_Business id={id!} />
        </FadeIntoView>
    )
}

export default ListingDetailsPage_Business