import Image from "next/image";
import type { FeatureItem, WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Bubbles, Glow } from "@/components/ui/Bubbles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accentText, panelInner, panelOuter, sectionScroll } from "@/components/ui/layout";

/**
 * One reason as a compact glass card: an aqua icon on a deep-sea circle with a thin ring, and beside it the title and
 * the text. On hover its line turns aqua and the glass gets a little brighter.
 */
const Reason = ({ item, delay }: { item: FeatureItem; delay: number }) => (
  <li
    data-reveal
    data-reveal-delay={delay}
    className="group flex items-start gap-4 rounded-[1.4rem] border border-[var(--color-glass-line)] bg-[var(--color-glass)] p-5 backdrop-blur-md transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--color-aqua)] lg:gap-[1.6rem] lg:rounded-[2rem] lg:border-[0.0625rem] lg:px-[2rem] lg:py-[1.6rem]"
  >
    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-aqua)] ring-1 ring-[var(--color-glass-line)] transition-shadow duration-500 group-hover:shadow-[0_0_2rem_var(--color-glow)] lg:size-[4.4rem] lg:ring-[0.0625rem]">
      <Icon name={item.icon} className="size-6 lg:size-[2rem]" strokeWidth={1.7} />
    </span>
    <div className="min-w-0">
      <h3 className="text-balance font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--color-white)] lg:text-[1.8rem]">{item.title}</h3>
      <p className="mt-1 font-sans text-[0.92rem] leading-[1.6] text-[var(--color-white-70)] lg:mt-[0.5rem] lg:text-[1.25rem] lg:leading-[2rem]">{item.text}</p>
    </div>
  </li>
);

/**
 * A deep-sea panel with bubbles and two drifting glows. From 1024px up the aquarium photo tall on the left (a thin
 * tilted frame behind it and the glass "98% of our tanks stay clear all year" card over its foot), and on the right the
 * heading with the four reasons two by two under it.
 * Phones and tablets: the heading, the photo, then the reasons (two by two from 640px).
 */
export const WhySection = ({ data }: { data?: WhyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} ${panelOuter}`}>
      {/* from 1024px up the panel is kept short enough to fit on one screen under the header */}
      <div className={`${panelInner} bg-[var(--color-ink)] lg:py-[2.8rem]`}>
        <Glow className="-left-40 -top-40 size-[26rem] lg:-left-[18rem] lg:-top-[20rem] lg:size-[60rem]" />
        <Glow tone="sky" className="-bottom-40 -right-40 size-[24rem] lg:-bottom-[22rem] lg:-right-[16rem] lg:size-[52rem]" />
        <Bubbles count={8} />

        <div className="grid gap-10 lg:grid-cols-[38rem_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-[5.6rem] lg:gap-y-[2.4rem]">
          <div className="lg:col-start-2">
            <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent tone="light" />
          </div>

          <div data-reveal className="relative mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-[4deg] rounded-[2rem] border border-[var(--color-glass-line)] bg-[var(--color-glass)] lg:rounded-[3rem] lg:border-[0.0625rem]"
            />
            {/* from 1024px up the photo is as tall as the heading and the reasons beside it, not taller */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-auto lg:h-full lg:rounded-[3rem]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                quality={90}
                sizes="(min-width: 1920px) 608px, (min-width: 1024px) 32vw, (min-width: 640px) 30rem, 26rem"
                className="object-cover"
              />
              <p className="absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-[1.25rem] border border-[var(--color-glass-line)] bg-[var(--color-ink-80)] px-4 py-3.5 backdrop-blur-xl sm:inset-x-4 sm:bottom-4 lg:inset-x-[2.4rem] lg:bottom-[2.4rem] lg:gap-[2rem] lg:rounded-[2rem] lg:border-[0.0625rem] lg:px-[2.8rem] lg:py-[2.2rem]">
                <span className={`w-fit font-display text-[2.2rem] font-semibold leading-none tracking-[-0.04em] lg:text-[5.2rem] ${accentText(true)}`}>{data.badge.value}</span>
                <span className="whitespace-pre-line font-sans text-[0.8rem] font-semibold leading-snug text-[var(--color-white)] lg:text-[1.35rem]">{data.badge.label}</span>
              </p>
            </div>
          </div>

          <ul className="grid content-start gap-4 sm:grid-cols-2 sm:gap-5 lg:col-start-2 lg:gap-[1.6rem]">
            {data.items.map((item, index) => (
              <Reason key={item.id} item={item} delay={(index % 2) * 90} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
