import TypographyComponent from "@/components/common/TypographyComponent";
import FadeIntoView from "@/components/common/animations/FadeIntoView";
import ReviewsCarousel from "./ReviewsCarousel";

const Feedback = () => {
  return (
    <FadeIntoView>
      <section className="rounded-2xl  py-10 text-center">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-lg font-bold leading-7 tracking-normal">
            Real Growth, Real Stories
          </h2>
          <TypographyComponent variant="h1" className="leading-12">
            See how businesses and warehouse providers are scaling with FLX
          </TypographyComponent>
          <TypographyComponent
            variant="body-large"
            className="max-w-180 text-center"
          >
            From e-commerce startups to industrial facility owners, our
            community is redefining what's possible in Saudi logistics.
          </TypographyComponent>
        </div>

        <ReviewsCarousel />
      </section>
    </FadeIntoView>
  );
};

export default Feedback;
