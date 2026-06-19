import React from "react";
import TypographyComponent from "@/components/common/TypographyComponent";
import FadeIntoView from "@/components/common/animations/FadeIntoView";
import TickIcon from "@/components/common/icons/TickIcon";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeatureCardProps {
  category: string;
  headline: string;
  items: FeatureItem[];
  buttonText: string;
}

const HowItWorks: React.FC = () => {
  const businessFeatures: FeatureItem[] = [
    {
      title: "Search Nearby Warehouses",
      description:
        "Discover verified storage options by location, type, and availability.",
    },
    {
      title: "Book Space in Minutes",
      description:
        "Secure flexible storage with clear pricing and simple monthly terms.",
    },
    {
      title: "Manage Inventory Remotely",
      description: "Track stock, movements, and orders from your dashboard.",
    },
  ];

  const providerFeatures: FeatureItem[] = [
    {
      title: "List Available Capacity",
      description:
        "Define your space, pricing, and storage specifications once.",
    },
    {
      title: "Accept Booking Requests",
      description: "Review and confirm bookings that fit your operations.",
    },
    {
      title: "Earn from Unused Space",
      description: "Increase occupancy and receive reliable monthly payouts.",
    },
  ];

  return (
    <FadeIntoView>
      <section className="rounded-2xl py-16 px-4  text-center">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-600">
            How It Works
          </h2>
          <TypographyComponent
            variant="h1"
            className="text-[#065F46] max-w-3xl leading-tight"
          >
            Flexible warehousing, simplified for both sides of the market.
          </TypographyComponent>
          <TypographyComponent
            variant="body-large"
            className="max-w-2xl text-gray-600"
          >
            From search to storage, FLX connects businesses with verified
            warehouse capacity — quickly, transparently, and without long-term
            commitments.
          </TypographyComponent>
        </div>

        {/* Feature Cards */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            category="For Businesses"
            headline="Find, book, and manage warehouse space — without long contracts."
            items={businessFeatures}
            buttonText="Find Your Space"
          />
          <FeatureCard
            category="For Warehouses Providers"
            headline="Turn unused capacity into predictable revenue."
            items={providerFeatures}
            buttonText="List Your Warehouse"
          />
        </div>
      </section>
    </FadeIntoView>
  );
};

const FeatureCard: React.FC<FeatureCardProps> = ({
  category,
  headline,
  items,
  buttonText,
}) => (
  <div className="bg-white p-10 min-w-[450px] rounded-3xl shadow-sm border border-gray-100 text-left flex flex-col h-full">
    <span className="font-bold text-gray-900 mb-6 block">{category}</span>
    <h3 className="text-2xl font-bold text-[#065F46] mb-8 leading-snug">
      {headline}
    </h3>

    <div className="space-y-6 grow mb-10">
      {items.map((item, idx) => (
        <div key={idx} className="flex gap-4">
          <div className="mt-1">
            <TickIcon />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm leading-none mb-1">
              {item.title}
            </h4>
            <p className="text-gray-500 text-xs leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>

    <button className="bg-[#006847] text-white px-6 py-2.5 rounded-lg font-semibold text-sm w-fit flex items-center gap-2 hover:bg-[#005238] transition-colors">
      {buttonText} <span>→</span>
    </button>
  </div>
);

export default HowItWorks;
