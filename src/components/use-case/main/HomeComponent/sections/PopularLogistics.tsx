"use client";

import FadeIntoView from "@/components/common/animations/FadeIntoView"
import { PropertyCardComponent } from "@/components/common/PropertyCardComponent"
import StyledDivider from "@/components/common/StyledDivider"
import TypographyComponent from "@/components/common/TypographyComponent"
import { usePublishedListings } from "@/hooks/discovery.hooks"
import { FC } from "react"

type IProps = {
    type: 'AVAILABLE_HUBS' | 'POPULAR_LOGISTICS'
}

const PopularLogistics: FC<IProps> = ({ type }) => {
    const { data: warehouses, isLoading, isError } = usePublishedListings({ page: 1, limit: 9 });
    return (
        <FadeIntoView>
            <div className="flex flex-col gap-6 my-15">
                {/* headings */}
                <div className="flex flex-col gap-3">
                    <TypographyComponent variant="h2">
                        {type == 'AVAILABLE_HUBS' ? 'Available Hubs' : 'Popular Logistics Hubs'}
                    </TypographyComponent>
                    <TypographyComponent>
                        {type === "POPULAR_LOGISTICS" ? "Top-rated facilities in regions with the most strategic economic value." : "Search, compare and book the best warehousing space for your business needs. Quality spaces, transparent pricing and easy booking."}
                    </TypographyComponent>
                    <StyledDivider />
                </div>

                {/* logistics */}
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                    {warehouses?.data.map((warehouse: any) => {
                        const {
                            id,
                            location,
                            images,
                            specs,
                        } = warehouse;

                        const image = {
                            src: images?.[0]?.imageUrl || "",
                            alt: location,
                        }

                        const pricePerMonth = specs?.pricing?.pricePerPalletPerMonth;

                        return (
                            <PropertyCardComponent
                                key={id}
                                id={id}
                                image={image}
                                title={location?.name}
                                pricePerMonth={pricePerMonth}
                                ratings={4.5}
                                ratedByTotal={20}
                                storage={warehouse.storageType}
                                pelletCount={String(warehouse.availablePaletteCapacity)}
                            />
                        )
                    })}
                </div>
            </div>
        </FadeIntoView>
    )
}

export default PopularLogistics
