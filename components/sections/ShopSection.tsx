import type { ShopData } from "@/types/templates.types";
import { ShopGrid } from "@/components/sections/ShopGrid";
import { catalogIntro, catalogTitle, pageX, sectionScroll } from "@/components/ui/layout";

/**
 * On the pearl page, set like a printed catalogue: the title in two shades of ink (from 1024px up the intro sits on its
 * right, level with its foot), then the fish and tank cards
 */
export const ShopSection = ({ data }: { data?: ShopData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} py-[var(--section-gap)]`}>
      <div className={pageX}>
        <ShopGrid data={data}>
          <div data-reveal className="lg:grid lg:grid-cols-[1fr_44rem] lg:items-end lg:gap-[6rem]">
            <h2 className={catalogTitle}>
              {data.titleTop} <span className="block text-[var(--color-text-muted)]">{data.titleAccent}</span>
            </h2>
            {data.description && (
              <p className={`mt-4 max-w-[40rem] lg:mt-0 lg:max-w-none lg:pb-[0.6rem] ${catalogIntro}`}>
                {data.description}
              </p>
            )}
          </div>
        </ShopGrid>
      </div>
    </section>
  );
};
