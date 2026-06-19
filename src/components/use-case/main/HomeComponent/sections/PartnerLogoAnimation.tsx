"use client";
import Image from "next/image";

const LOGOS = [
  "/home/partner-logos/Frame-1.png",
  "/home/partner-logos/Frame-2.png",
  "/home/partner-logos/Frame-3.png",
  "/home/partner-logos/Frame-4.png",
  "/home/partner-logos/Frame-5.png",
  "/home/partner-logos/Frame-6.png",
  "/home/partner-logos/Frame-7.png",
  "/home/partner-logos/Frame-8.png",
  "/home/partner-logos/Frame-9.png",
  "/home/partner-logos/Frame-10.png",
  "/home/partner-logos/Frame-11.png",
  "/home/partner-logos/Frame-12.png",
  "/home/partner-logos/Frame-13.png",
  "/home/partner-logos/Frame-14.png",
];

const PartnerLogoAnimation = () => {
  return (
    <div className="relative overflow-hidden py-12">
      <div className="flex animate-slide ">
        {/* Track 1 */}
        <div className="flex shrink-0 items-center">
          {LOGOS.map((logo, i) => (
            <span key={`1-${i}`} className="mx-10">
              <Image alt="logo" src={logo} width={87} height={20} />
            </span>
          ))}
        </div>

        {/* Track 2 - duplicate for seamless loop */}
        <div className="flex shrink-0 items-center">
          {LOGOS.map((logo, i) => (
            <span key={`2-${i}`} className="mx-10">
              <Image alt="logo" src={logo} width={87} height={20} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnerLogoAnimation;
