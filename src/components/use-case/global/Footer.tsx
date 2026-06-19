import React from "react";
import Link from "next/link";
import FlxLogo from "../../common/icons/FlxLogo";
import LinkComponent from "../../common/LinkComponent";
import { Facebook, Instagram, Linkedin, Languages } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const footerData: FooterSection[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "How It Works", href: "https://flxarabia.com" },
      { label: "About Us", href: "https://flxarabia.com" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "https://flxarabia.com" },
      { label: "FAQs", href: "https://flxarabia.com" },
      { label: "Contact Us", href: "https://flxarabia.com" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Terms of Use", href: "https://flxarabia.com" },
      { label: "Privacy Policy", href: "https://flxarabia.com" },
      { label: "Cookie Policy", href: "https://flxarabia.com" },
    ],
  },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#006847] text-white pt-16 pb-8 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <LinkComponent to="/" className="flex items-center gap-2">
              <FlxLogo color="#FFFFFF" />
            </LinkComponent>
            <p className="text-sm leading-relaxed max-w-[200px] opacity-90">
              Instant, Flexible Access to Warehouse Storage.
            </p>
            <div className="flex gap-4 mt-2">
              <SocialIcon Icon={Facebook} href="#" />
              <SocialIcon Icon={Instagram} href="#" />
              <SocialIcon Icon={Linkedin} href="#" />
            </div>
          </div>

          {/* Link Columns */}
          {footerData.map((section) => (
            <div key={section.title} className="flex flex-col gap-6">
              <h3 className="font-bold text-lg">{section.title}</h3>
              <ul className="flex flex-col gap-4">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                      target="_blank"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-80">
            © {currentYear} Flexible Logistics Exchange. All rights reserved.
          </p>
          <button className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
            <Languages size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ Icon, href }: { Icon: any; href: string }) => (
  <a
    href={href}
    className="w-8 h-8 flex items-center justify-center rounded-full border border-white/30 hover:bg-white/10 transition-colors"
  >
    <Icon size={16} strokeWidth={2} />
  </a>
);

export default Footer;
