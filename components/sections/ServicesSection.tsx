import Image from "next/image";
import type { ServicesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Bubbles, Glow } from "@/components/ui/Bubbles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { panelInner, panelOuter, sectionScroll } from "@/components/ui/layout";

/**
 * A deep-sea panel with bubbles and a soft sky glow. The heading split (title left, intro right), then the four services
 * as tall photo cards, four in a row from 1024px up, two on tablets, one on phones. Each card is its photo, darkened
 * toward the foot: the service number in a glass circle and the price on a glass chip at the top; at the foot an aqua
 * icon circle, the title and the text (from 1024px up the titles are one line each and the text keeps room for three, so the
 * icons, titles and texts of the four cards line up). On hover the photo zooms in a little, the card's line turns aqua and an aqua
 * line grows along its foot.
 */
export const ServicesSection = ({ data }: { data?: ServicesData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} ${panelOuter}`}>
      <div className={`${panelInner} bg-[var(--color-ink)]`} style={{ paddingBlock: "calc(var(--section-gap) * 0.75)" }}>
        <Glow tone="sky" className="-right-40 -top-40 size-[28rem] lg:-right-[20rem] lg:-top-[24rem] lg:size-[64rem]" />
        <Bubbles count={7} />
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="split" breakAccent tone="light" />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[2rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className="group relative isolate flex aspect-[2/3] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-[var(--color-glass-line)] p-5 transition-colors duration-500 after:absolute after:bottom-0 after:left-0 after:h-1 after:w-0 after:bg-[linear-gradient(90deg,var(--color-aqua),var(--color-sky))] after:transition-[width] after:duration-700 hover:border-[var(--color-aqua)] hover:after:w-full lg:rounded-[2.2rem] lg:border-[0.0625rem] lg:p-[2.4rem] lg:after:h-[0.3rem]"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                quality={90}
                sizes="(min-width: 1920px) 420px, (min-width: 1024px) 22vw, (min-width: 640px) 46vw, 92vw"
                className="-z-20 object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ink-30)_0%,transparent_30%,var(--color-ink-80)_62%,var(--color-ink)_100%)]" />

              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 lg:inset-x-[2rem] lg:top-[2rem]">
                <span className="grid size-10 place-items-center rounded-full border border-[var(--color-glass-line)] bg-[var(--color-glass)] font-display text-[0.95rem] font-semibold text-[var(--color-white)] backdrop-blur-md lg:size-[4rem] lg:border-[0.0625rem] lg:text-[1.35rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-[var(--color-glass-line)] bg-[var(--color-glass)] px-3 py-1.5 font-sans text-[0.76rem] font-bold text-[var(--color-white)] backdrop-blur-md lg:border-[0.0625rem] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1.08rem]">
                  {item.price}
                </span>
              </div>

              <span className="grid size-12 place-items-center rounded-full bg-[linear-gradient(110deg,var(--color-aqua),var(--color-sky))] text-[var(--color-ink)] shadow-[0_0.8rem_2rem_-0.8rem_var(--color-glow)] transition-transform duration-500 group-hover:-rotate-12 lg:size-[5rem]">
                <Icon name={item.icon} className="size-6 lg:size-[2.3rem]" strokeWidth={1.8} />
              </span>
              <h3 className="text-balance mt-4 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-white)] lg:mt-[1.6rem] lg:text-[2rem] lg:leading-[2.5rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.92rem] leading-[1.6] text-[var(--color-white-70)] lg:mt-[0.9rem] lg:min-h-[5.7rem] lg:text-[1.2rem] lg:leading-[1.9rem]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
