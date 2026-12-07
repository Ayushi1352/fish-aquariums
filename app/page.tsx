import rawData from "@/data/templates.json";
import type { FinvoraTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhySection } from "@/components/sections/WhySection";
import { ShopSection } from "@/components/sections/ShopSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: FinvoraTemplateData = rawData;
const sectionData = templateData.categories.Aquarium.sections;
const commonData = templateData.common;
const servicesData = sectionData.Services?.variants?.AquariumServices1;
const shopData = sectionData.Shop?.variants?.AquariumShop1;

/*
  One landing page. Each section's id (templates.json) matches the menu and footer links ("#about-us" → id="about-us").
  The reviews name the service they booked from the services, the enquiry form lists the services and the shop's fish
  and tanks, and a shop card's "Enquire" button picks that fish or tank in the form (#contact).
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.AquariumHero1} />
      <AboutSection data={sectionData.About?.variants?.AquariumAbout1} />
      <ServicesSection data={servicesData} />
      <ProcessSection data={sectionData.Process?.variants?.AquariumProcess1} />
      <WhySection data={sectionData.Why?.variants?.AquariumWhy1} />
      <ShopSection data={shopData} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.AquariumTestimonials1} services={servicesData?.items} />
      <FaqSection data={sectionData.Faq?.variants?.AquariumFaq1} />
      <ContactSection
        data={sectionData.Contact?.variants?.AquariumContact1}
        form={sectionData.EnquiryForm?.variants?.AquariumEnquiryForm1}
        services={servicesData?.items}
        products={shopData?.items}
        company={commonData.company}
      />
    </main>
  );
}
