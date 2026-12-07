import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the dark panels (the header over the hero, the footer), "dark" on white (the header once the page scrolls) */
  tone?: "light" | "dark";
  className: string;
};

/**
 * The Finvora logo image (templates.json → company.logo, and company.logoLight with white letters for dark backgrounds):
 * a sea teal rounded square with a white fish, a wave under it and two coral bubbles, beside "finvora" in a serif and the
 * small spaced words AQUARIUMS & AQUASCAPES, on transparent. It is sized in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className }: LogoProps) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.2em] w-auto ${className}`}
  />
);
