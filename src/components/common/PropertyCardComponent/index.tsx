import { FC } from "react";
import Link from "next/link";
import ImageComponent from "../ImageComponent";
import { SINGLE_HUB } from "@/lib/constants";
import TypographyComponent from "../TypographyComponent";
import StarIcon from "../icons/StarIcon";

type IProps = SINGLE_HUB & {
  id: string;
};

const PropertyCardComponent: FC<IProps> = ({
  id,
  image,
  title,
  ratings,
  ratedByTotal,
  storage,
  pelletCount,
  pricePerMonth,
}) => {
  return (
    <Link href={`/warehouse/${id}`} className="block">
      <div className="flex flex-col w-full gap-2 cursor-pointer hover:shadow-md p-2 rounded-lg transition-all transition-duration-1000">
        <ImageComponent
          source={image.src}
          altText={image.alt}
          width={282}
          height={200}
          className="w-full h-50 rounded-lg"
          objectFit="cover"
        />
        <TypographyComponent className="font-bold text-base">
          {title}
        </TypographyComponent>
        <div className="flex gap-1">
          <span>
            <StarIcon />
          </span>
          <span>
            {ratings} ({ratedByTotal})
          </span>
        </div>
        <div className="flex items-center gap-1">
          <TypographyComponent className="font-bold text-lg leading-7">
            SAR {pricePerMonth}
          </TypographyComponent>
          <TypographyComponent className="text-xs leading-4">
            / Pallet / Month
          </TypographyComponent>
        </div>
      </div>
    </Link>
  );
};

const PropertyCardComponent_Compressed: FC<IProps> = ({
  id,
  image,
  title,
  ratings,
  ratedByTotal,
  storage,
  pelletCount,
  pricePerMonth,
}) => {
  return (
    <Link href={`/warehouse/${id}`} className="block">
      <div className="flex flex-row w-full gap-4 cursor-pointer hover:shadow-md p-2 rounded-xl transition-all duration-300">

        <div className="flex-shrink-0">
          <ImageComponent
            source={image.src}
            altText={image.alt}
            width={80}
            height={80}
            className="w-20 h-20 rounded-xl"
            objectFit="cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-1">
          <TypographyComponent className="font-semibold text-gray-900 line-clamp-1">
            {title}
          </TypographyComponent>

          <div className="flex items-center gap-2 text-xs text-gray-700">
            <span className="text-orange-500">
              <StarIcon />
            </span>
            <span className="font-medium">
              {ratings} <span className="text-gray-500">({ratedByTotal})</span>
            </span>
          </div>

          <div className="flex items-baseline gap-1 mt-1">
            <TypographyComponent className="font-bold text-lg leading-7">
              SAR {pricePerMonth}
            </TypographyComponent>
            <TypographyComponent className="text-xs text-gray-600">
              / Pallet / Month
            </TypographyComponent>
          </div>
        </div>

      </div>
    </Link>
  );
};

export { PropertyCardComponent, PropertyCardComponent_Compressed };
