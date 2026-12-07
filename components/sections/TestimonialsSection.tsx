import Image from "next/image";
import type { ServiceItem, TestimonialItem, TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Glow } from "@/components/ui/Bubbles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { panelInner, panelOuter, sectionScroll } from "@/components/ui/layout";
import { fill } from "@/components/ui/text";

/** A row of amber stars */
const Stars = ({ count, label, className }: { count: number; label: string; className: string }) => (
  <span role="img" aria-label={label} className="flex gap-0.5 text-[var(--color-amber)] lg:gap-[0.3rem]">
    {Array.from({ length: count }, (_, n) => (
      <Icon key={n} name="FaStar" className={className} />
    ))}
  </span>
);

type ReviewProps = {
  item: TestimonialItem;
  data: TestimonialsData;
  service?: ServiceItem;
};

/**
 * One review as a card: the stars, the review, then the photo, the name, the town and the service they booked on a
 * small chip. A large quote mark sits faintly in the top right corner. Every card is white and turns deep sea with a
 * soft aqua glow only on hover.
 */
const Review = ({ item, data, service }: ReviewProps) => (
  <figure className="group relative isolate flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-[var(--color-white)] p-5 text-[var(--color-ink)] transition-[transform,background-color,color] duration-500 hover:-translate-y-1 hover:bg-[var(--color-ink)] hover:text-[var(--color-white)] sm:p-6 lg:rounded-[1.8rem] lg:p-[2.4rem]">
    <Glow className="-right-24 -top-24 size-64 opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:-right-[9rem] lg:-top-[9rem] lg:size-[22rem]" />
    <Icon
      name="TbQuote"
      className="absolute right-4 top-4 size-11 text-[var(--color-aqua-soft)] transition-colors duration-500 group-hover:text-[var(--color-aqua)] group-hover:opacity-40 lg:right-[2rem] lg:top-[2rem] lg:size-[4.6rem]"
      strokeWidth={1.3}
    />
    <Stars count={item.stars} label={fill(data.ratingLabel, { stars: item.stars })} className="size-4 lg:size-[1.5rem]" />
    <blockquote
      className="mt-4 flex-1 font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text)] transition-colors duration-500 group-hover:text-[var(--color-white)] lg:mt-[1.6rem] lg:text-[1.15rem] lg:leading-[1.9rem]"
    >
      “{item.quote}”
    </blockquote>
    <figcaption
      className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4 transition-colors duration-500 group-hover:border-[var(--color-glass-line)] lg:mt-[2rem] lg:gap-[1rem] lg:border-t-[0.0625rem] lg:pt-[1.6rem]"
    >
      <span className="relative block size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--color-aqua-soft)] transition-colors duration-500 group-hover:ring-[var(--color-aqua)] lg:size-[4rem] lg:ring-[0.2rem]">
        <Image src={item.image} alt={item.imageAlt} fill quality={90} sizes="(min-width: 1920px) 64px, (min-width: 1024px) 4vw, 2.75rem" className="object-cover" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[1rem] font-semibold tracking-[-0.02em] lg:text-[1.3rem]">{item.name}</span>
        <span className="block font-sans text-[0.8rem] text-[var(--color-text-muted)] transition-colors duration-500 group-hover:text-[var(--color-white-70)] lg:text-[1rem]">{item.role}</span>
        {service && (
          <span
            className="mt-2 inline-block rounded-full bg-[var(--color-aqua-soft)] px-2.5 py-1 font-sans text-[0.7rem] font-bold text-[var(--color-aqua-deep)] transition-colors duration-500 group-hover:bg-[var(--color-glass)] group-hover:text-[var(--color-aqua)] lg:mt-[0.6rem] lg:px-[0.85rem] lg:py-[0.35rem] lg:text-[0.85rem]"
          >
            <span className="sr-only">{data.serviceLabel}: </span>
            {service.title}
          </span>
        )}
      </span>
    </figcaption>
  </figure>
);

/**
 * A pale aqua panel. The heading, then the three reviews side by side. Tablets: the first review across the width, the other two side by
 * side under it; phones: one under the other. `services` gives each review the name of the service it booked.
 */
export const TestimonialsSection = ({ data, services = [] }: { data?: TestimonialsData; services?: ServiceItem[] }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} ${panelOuter}`}>
      <div className={`${panelInner} bg-[var(--color-bg-tint)]`}>
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} breakAccent />

        <ul className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 90} className={index === 0 ? "md:col-span-2 lg:col-span-1" : ""}>
              <Review item={item} data={data} service={services.find((service) => service.id === item.serviceId)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
