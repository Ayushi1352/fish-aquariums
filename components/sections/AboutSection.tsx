import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { catalogIntro, catalogTitle, pageX, sectionScroll } from "@/components/ui/layout";

/**
 * On the pearl page: one photo on one side, the text on the other. The text: the label after a short aqua line, the
 * title (its second line in deep aqua), the intro, then the two promises one under the other, each with an aqua line on
 * its left.
 * From 1024px up the photo sits on the left (48rem wide) and the text is centred beside it; the section keeps the height
 * it always had (43.8rem, more only if the text ever needs it). Phones and tablets: the text first, the photo under it.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} py-[var(--section-gap)]`}>
      <div className={`grid gap-10 ${pageX} lg:min-h-[43.8rem] lg:grid-cols-[48rem_1fr] lg:items-center lg:gap-[7rem]`}>
        <div className="min-w-0">
          <div data-reveal>
            <p className="flex items-center gap-3 font-sans text-[0.85rem] font-semibold text-[var(--color-aqua-deep)] lg:gap-[1.2rem] lg:text-[1.2rem]">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--color-aqua-deep)] lg:h-[0.125rem] lg:w-[3.2rem]" />
              {data.label}
            </p>
            <h2 className={`mt-4 lg:mt-[1.6rem] ${catalogTitle}`}>
              {data.titleTop} <span className="block text-[var(--color-aqua-deep)]">{data.titleAccent}</span>
            </h2>
            <p className={`mt-5 max-w-[40rem] lg:mt-[2.4rem] lg:max-w-[60rem] ${catalogIntro}`}>{data.description}</p>
          </div>

          <ul className="mt-8 flex flex-col gap-6 lg:mt-[3.6rem] lg:gap-[2.4rem]">
            {data.features.map((feature, index) => (
              <li
                key={feature.id}
                data-reveal
                data-reveal-delay={index * 90}
                className="border-l-2 border-[var(--color-aqua-deep)] pl-4 lg:border-l-[0.1875rem] lg:pl-[2rem]"
              >
                <h3 className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)] lg:text-[1.6rem]">{feature.title}</h3>
                <p className="mt-1 font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.3rem] lg:text-[1.2rem] lg:leading-[1.9rem]">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-[0.75rem] bg-[var(--color-aqua-soft)] sm:max-w-[40rem] lg:order-first lg:aspect-auto lg:max-w-none lg:self-stretch"
        >
          <Image
            src={data.primaryImage}
            alt={data.primaryImageAlt}
            fill
            quality={90}
            sizes="(min-width: 1920px) 768px, (min-width: 1024px) 40vw, (min-width: 640px) 40rem, 92vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};
