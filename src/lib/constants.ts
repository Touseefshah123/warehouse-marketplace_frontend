export type SINGLE_HUB = {
  image: {
    src: string;
    alt: string;
  };
  title: string;
  ratings: number;
  ratedByTotal: number;
  storage: STORAGE_TYPES[];
  pelletCount: string;
  pricePerMonth: number;
};

const STORAGE_TYPES = ["Dry Storage", "Cold Storage", "Warm Storage"] as const;
type STORAGE_TYPES = (typeof STORAGE_TYPES)[number];

export const SITE_NAME = "Flx";
export const X_DIMENSIONS: string =
  "mx-auto w-full px-[30px] md:px-[60px] max-w-[1200px]";
const HUBS: SINGLE_HUB[] = [
  {
    image: {
      src: "/home/popular-logistics/Image-1.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Global Gateway Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/popular-logistics/Image-2.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/popular-logistics/Image-3.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/popular-logistics/Image-4.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/popular-logistics/Image-5.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/popular-logistics/Image-6.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/popular-logistics/Image-7.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/popular-logistics/Image-8.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
];

const AVAILABLE_HUBS: SINGLE_HUB[] = [
  {
    image: {
      src: "/home/available-hubs/Image-1.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Global Gateway Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/available-hubs/Image-2.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/available-hubs/Image-3.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/available-hubs/Image-4.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/available-hubs/Image-5.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/available-hubs/Image-6.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/available-hubs/Image-7.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
  {
    image: {
      src: "/home/available-hubs/Image-8.png",
      alt: "Warehouse exterior with trucks parked outside",
    },
    title: "Dubai South Logistics Hub",
    ratings: 4.5,
    ratedByTotal: 24,
    storage: ["Dry Storage", "Cold Storage"],
    pelletCount: "120+",
    pricePerMonth: 45,
  },
];

export const REGISTRATION = {
  TITLE: "Flexible Warehouse Space.",
  SUB_TITLE: "When You Need It. Where You Need It.",

  DESCRIPTION: [
    "Book verified warehouse space on-demand — no long-term",
    "contracts, no complex negotiations.",
  ],
  TAGS: [
    "Verified Warehouses",
    "Monthly Billing",
    "Insured & Compliant",
    "GCC-ready",
  ],
};

export const CONTENT = {
  HOME: {
    HERO: {
      IMAGE_ALT:
        "A large warehouse containing different items and bots transporting them",
      TITLE: "Flexible Warehouse Space.",
      SUB_TITLE: "When You Need It. Where You Need It.",
      DESCRIPTION:
        "Book verified warehouse space on-demand — no long-term contracts, no complex negotiations.",
      TAGS: [
        "Verified Warehouses",
        "Monthly Billing",
        "Insured & Compliant",
        "GCC Ready",
      ],
      OPTIONS: {
        STORAGE_TYPES: ["Dry Storage", "Cold Storage", "Warm Storage"],
        CAPACITY: [
          "< 500 sqft",
          "500 - 2000 sqft",
          "2000 - 5000 sqft",
          "5000+ sqft",
        ],
        DURATION: [
          "1 - 3 months",
          "3 - 6 months",
          "6 - 12 months",
          "12+ months",
        ],
      },
    },
    POPULAR_LOGISTICS: {
      TITLE: "Popular Logistics Hubs",
      DESCRIPTION:
        "Top-rated facilities in the region’s most strategic economic zones.",
      HUBS,
    },
    AVAILABLE_HUBS: {
      TITLE: "Available Now",
      DESCRIPTION:
        "Scalable storage ready for immediate move-in—perfect for Ramadan or GITEX demand.",
      HUBS: AVAILABLE_HUBS,
    },
  },
  SEARCH: {
    TITLE: "Search Results",
    HUBS: AVAILABLE_HUBS,
  },
};
