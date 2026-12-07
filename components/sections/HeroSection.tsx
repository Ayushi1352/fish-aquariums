import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Bubbles, Glow } from "@/components/ui/Bubbles";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, ghostButtonClass } from "@/components/ui/buttonStyles";
import { accentText, panelInner, panelOuter } from "@/components/ui/layout";

/**
 * The first tank: a deep-sea panel filled edge to edge by the planted tank photo, darkened from the left (from the
 * bottom on phones) so the text reads, with bubbles rising and a soft aqua glow. The floating header sits inside its top.
 * The label and the large grotesk title across the panel (the second line in the aqua gradient); under them on the left
 * the text and the two buttons ("Explore the Shop" in aqua, "Book a Free Consultation" in glass), and from 1024px up the
 * frosted "Quarantined & health checked" chip on the right, level with the buttons. The panel is only as tall as its
 * content. Phones and tablets: everything one under the other.
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${panelOuter} pt-2 sm:pt-3 md:pt-4 lg:pt-[2.4rem]`}>
      <div className={`${panelInner} bg-[var(--color-ink)] pt-24 sm:pt-28 lg:pt-[12.4rem]`}>
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          priority
          quality={90}
          sizes="(min-width: 1920px) 1844px, 98vw"
          className="-z-20 object-cover object-[70%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ink-30)_0%,var(--color-ink-80)_45%,var(--color-ink)_100%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_0%,var(--color-ink-80)_38%,var(--color-ink-30)_72%,var(--color-ink-80)_100%)]"
        />
        <Glow className="-bottom-40 -left-32 size-[26rem] lg:-bottom-[24rem] lg:-left-[16rem] lg:size-[56rem]" />
        <Bubbles />

        <div data-reveal>
          <SectionLabel label={data.label} light />
          <h1 className="mt-5 font-display text-[length:min(2.6rem,calc((100vw-2.5rem)/10.2))] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-white)] sm:text-[length:min(4rem,calc((100vw-4rem)/10.2))] lg:mt-[2rem] lg:text-[6.6rem] lg:leading-[6.8rem]">
            <span className="block">{data.titleTop}</span>
            <span className={`block w-fit ${accentText(true)}`}>{data.titleAccent}</span>
          </h1>
        </div>

        <div className="mt-5 grid gap-8 lg:mt-[2rem] lg:grid-cols-[1fr_auto] lg:items-end lg:gap-[8rem]">
          <div data-reveal className="min-w-0">
            <p className="max-w-[36rem] font-sans text-[1rem] leading-[1.7] text-[var(--color-white-70)] sm:text-[1.1rem] lg:max-w-[62rem] lg:text-[1.55rem] lg:leading-[2.55rem]">
              {data.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-[4.6rem] lg:gap-[1.2rem]">
              <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
                {data.primaryButton.text}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
              </a>
              <a href={data.secondaryButton.url} className={`${ghostButtonClass} ${buttonSize}`}>
                {data.secondaryButton.text}
              </a>
            </div>
          </div>

          <p
            data-reveal
            className="flex w-fit items-center gap-2.5 rounded-full border border-[var(--color-glass-line)] bg-[var(--color-glass)] py-1.5 pl-1.5 pr-4 backdrop-blur-md lg:gap-[1rem] lg:border-[0.0625rem] lg:py-[0.7rem] lg:pl-[0.7rem] lg:pr-[1.8rem]"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(110deg,var(--color-aqua),var(--color-sky))] text-[var(--color-ink)] lg:size-[3.8rem]">
              <Icon name={data.badge.icon} className="size-[1.1rem] lg:size-[1.8rem]" strokeWidth={1.9} />
            </span>
            <span className="whitespace-pre-line font-sans text-[0.72rem] font-bold leading-tight text-[var(--color-white)] sm:text-[0.78rem] lg:text-[1.1rem]">{data.badge.label}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
