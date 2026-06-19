import ReviewCard from "@/components/common/ReviewCard";
import React from "react";

interface ReviewData {
  text: string;
  author: string;
  role: string;
}

const ReviewsCarousel: React.FC = () => {
  const reviews: ReviewData[] = [
    {
      text: "As a growing D2C brand in Riyadh, seasonal peaks used to be a nightmare. With FLX, we secured 50 air-conditioned pallet positions for Ramadan in minutes, not months. It's the agility we've always needed.",
      author: "Ahmed S.",
      role: "Founder of Desert Bloom E-commerce",
    },
    {
      text: "We had 15% 'dead space' in our Dammam facility that was just sitting idle. Listing on FLX allowed us to monetize that space with zero disruption to our core operations. It's a game-changer for our bottom line.",
      author: "Omar K.",
      role: "Operations Manager at Eastern Logistics Parks",
    },
    {
      text: "We had 15% 'dead space' in our Dammam facility that was just sitting idle. Listing on FLX allowed us to monetize that space with zero disruption to our core operations. It's a game-changer for our bottom line.",
      author: "Omar K.",
      role: "Operations Manager at Eastern Logistics Parks",
    },
    {
      text: "We had 15% 'dead space' in our Dammam facility that was just sitting idle. Listing on FLX allowed us to monetize that space with zero disruption to our core operations. It's a game-changer for our bottom line.",
      author: "Omar K.",
      role: "Operations Manager at Eastern Logistics Parks",
    },
  ];

  return (
    <div className="flex gap-6 p-8 font-sans overflow-x-auto no-scrollbar">
      {reviews.map((review, index) => (
        <ReviewCard key={index} {...review} />
      ))}
    </div>
  );
};

export default ReviewsCarousel;
