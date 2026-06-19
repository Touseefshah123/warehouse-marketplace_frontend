import { X_DIMENSIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  Feedback,
  Hero,
  HowItWorks,
  Partners,
  PopularLogistics,
  WhyFLX,
} from "@/lib/imports/components";

const HomeComponent = () => {
  return (
    <div className="bg-[#F4F7F6] pt-6">
      {/* Upper */}
      <div className={cn(X_DIMENSIONS)}>
        <div className="mb-[200px] lg:mb-[290px]">
          <Hero />
        </div>
        <PopularLogistics type="POPULAR_LOGISTICS" />
        <PopularLogistics type="AVAILABLE_HUBS" />
        <Partners />
      </div>

      {/* Middle */}
      <div>
        <WhyFLX />
      </div>

      {/* Lower */}
      <div className={cn(X_DIMENSIONS)}>
        <Feedback />
        <HowItWorks />
      </div>
    </div>
  );
};

export default HomeComponent;
