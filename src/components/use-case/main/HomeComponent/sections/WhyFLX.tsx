
import Image from "next/image";

import {
  FlexibleContractsIcon,
  FullVisibilityIcon,
  SecurePaymentsIcon,
  StorageImage,
  VerifiedFacilitiesIcon,
} from "@/lib/imports/assets";
import FadeIntoView from "@/components/common/animations/FadeIntoView";
import { X_DIMENSIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const WhyFLX = () => {
  const features = [
    {
      icon: <VerifiedFacilitiesIcon />,
      title: "Verified Facilities",
      description: "KYB checked warehouses with compliance documentation",
    },
    {
      icon: <FlexibleContractsIcon />,
      title: "Flexible Contracts",
      description: "Scale up or down monthly — no long-term lock-ins",
    },
    {
      icon: <FullVisibilityIcon />,
      title: "Full Visibility",
      description: "Real-time inventory movements and reports",
    },
    {
      icon: <SecurePaymentsIcon />,
      title: "Secure Payments",
      description: "Local payment gateways; transparent invoices",
    },
  ];

  const stats = [
    {
      value: "10%",
      label: "GDP Contribution",
      description:
        "Driving Saudi Arabia's goal to become a global logistics hub by 2030.",
    },
    {
      value: "35%",
      label: "SME Growth",
      description:
        "Empowering small businesses to lead the Kingdom's economic diversification.",
    },
    {
      value: "100%",
      label: "Data Sovereignty",
      description: "All data is hosted locally on Oracle Cloud Jeddah/Riyadh.",
    },
  ];

  return (
    <FadeIntoView>
      <section className="relative overflow-hidden">
        {/* Header Section with Green Background */}
        <div className="bg-[#0a6847] text-white py-16 px-6">
          <div className="container mx-auto">
            <h2 className="text-5xl md:text-[48px] font-bold text-center mb-12">
              Why Choose FLX?
            </h2>
            {/* <TypographyComponent variant="h1" className="mb-12 text-white">
              Why Choose FLX?
            </TypographyComponent> */}

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center space-y-4"
                >
                  <div className="text-white">{feature.icon}</div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section with Image */}
        <div className={cn("container mx-auto px-16 py-16", X_DIMENSIONS)}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            {/* Image */}
            <div className="relative rounded-lg overflow-hidden shadow-xl border-2 w-full max-w-[572px] aspect-[572/592]">
              <Image
                src={StorageImage.src}
                alt="FLX Logistics Facility"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Stats */}
            <div className="space-y-10">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-5xl md:text-6xl font-bold text-[#0a6847]">
                    {stat.value}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">
                    {stat.label}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </FadeIntoView>
  );
};

export default WhyFLX;
