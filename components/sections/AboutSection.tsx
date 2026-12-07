import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accentText, pageX, sectionScroll } from "@/components/ui/layout";

/**
 * On the pearl page. From 1024px up the text on the left: the heading, then the two promises side by side as white cards
 * (an aqua icon on a pale aqua square, the title and the text; on hover the card lifts and its line turns aqua). On the
 * right a bento of three tiles: the home aquarium tall on the left, and on the right the deep-sea "10+ Years in
 * fishkeeping" tile (the figure in the aqua gradient, soft rings behind it) above the community tank.
 * From 1024px up both columns are exactly as tall as each other: the bento takes the text column's height (the cards
 * stretch to its foot).
 * Phones and tablets: the text and cards first, the bento under them.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} py-[var(--section-gap)]`}>
      <div className={`grid gap-12 ${pageX} lg:grid-cols-[48rem_1fr] lg:items-stretch lg:gap-[7rem]`}>
        <div className="min-w-0 lg:flex lg:flex-col">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent />

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[2.2rem] lg:flex-1 lg:gap-[1.4rem]">
            {data.features.map((feature, index) => (
              <li
                key={feature.id}
                data-reveal
                data-reveal-delay={index * 90}
                className="group rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-white)] p-5 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-[var(--color-aqua)] hover:shadow-[0_2rem_3.6rem_-2.4rem_var(--color-shadow-strong)] sm:p-6 lg:rounded-[2rem] lg:border-[0.0625rem] lg:px-[2.2rem] lg:py-[1.8rem]"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-[var(--color-aqua-soft)] text-[var(--color-aqua-deep)] transition-colors duration-500 group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-aqua)] lg:size-[3.8rem] lg:rounded-[1.1rem]">
                  <Icon name={feature.icon} className="size-6 lg:size-[1.8rem]" strokeWidth={1.7} />
                </span>
                <h3 className="text-balance mt-5 font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-[var(--color-ink)] lg:mt-[1.1rem] lg:text-[1.65rem]">{feature.title}</h3>
                <p className="mt-1.5 font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.15rem] lg:leading-[1.8rem]">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          className="mx-auto grid aspect-[1/1.02] w-full max-w-[34rem] grid-cols-[1.15fr_1fr] grid-rows-[0.85fr_1.15fr] gap-2.5 sm:max-w-[40rem] sm:gap-3 lg:order-first lg:aspect-auto lg:h-full lg:max-w-none lg:gap-[1.6rem]"
        >
          <div className="relative row-span-2 overflow-hidden rounded-[1.5rem] lg:rounded-[2.4rem]">
            <Image
              src={data.primaryImage}
              alt={data.primaryImageAlt}
              fill
              quality={90}
              sizes="(min-width: 1920px) 450px, (min-width: 1024px) 24vw, (min-width: 640px) 21rem, 52vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <p className="relative isolate flex flex-col justify-end overflow-hidden rounded-[1.5rem] bg-[var(--color-ink)] p-4 sm:p-5 lg:rounded-[2.4rem] lg:p-[2.8rem]">
            <span
              aria-hidden="true"
              className="absolute -right-10 -top-10 -z-10 size-36 rounded-full border border-[var(--color-glass-line)] shadow-[0_0_0_1.4rem_var(--color-glass),0_0_0_2.8rem_var(--color-glass)] lg:-right-[5rem] lg:-top-[5rem] lg:size-[20rem] lg:border-[0.0625rem] lg:shadow-[0_0_0_2.4rem_var(--color-glass),0_0_0_4.8rem_var(--color-glass)]"
            />
            <span className={`w-fit font-display text-[2.4rem] font-semibold leading-none tracking-[-0.04em] sm:text-[3rem] lg:text-[6.4rem] ${accentText(true)}`}>{data.badge.value}</span>
            <span className="mt-1 font-sans text-[0.78rem] font-semibold leading-snug text-[var(--color-white-70)] sm:text-[0.88rem] lg:mt-[0.8rem] lg:text-[1.3rem]">
              {data.badge.label}
            </span>
          </p>
          <div className="relative overflow-hidden rounded-[1.5rem] lg:rounded-[2.4rem]">
            <Image
              src={data.secondaryImage}
              alt={data.secondaryImageAlt}
              fill
              quality={90}
              sizes="(min-width: 1920px) 390px, (min-width: 1024px) 21vw, (min-width: 640px) 19rem, 46vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
