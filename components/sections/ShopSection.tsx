import type { ShopData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShopGrid } from "@/components/sections/ShopGrid";
import { pageX, sectionScroll } from "@/components/ui/layout";

/** On the pearl page: the heading with the filter beside it (under it on phones and tablets), then the fish and tank cards */
export const ShopSection = ({ data }: { data?: ShopData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} py-[var(--section-gap)]`}>
      <div className={pageX}>
        <ShopGrid data={data}>
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent />
        </ShopGrid>
      </div>
    </section>
  );
};
