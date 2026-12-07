import Image from "next/image";
import type { ServiceItem, TestimonialItem, TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Glow } from "@/components/ui/Bubbles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accentText, panelInner, panelOuter, sectionScroll } from "@/components/ui/layout";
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
  featured: boolean;
};

/**
 * One review as a card: the stars, the review, then the photo, the name, the town and the service they booked on a
 * small chip. A large quote mark sits faintly in the top right corner. The first review is featured: deep sea with a
 * soft aqua glow and the review in the grotesk, larger; the others are white.
 */
const Review = ({ item, data, service, featured }: ReviewProps) => (
  <figure
    className={`relative isolate flex h-full flex-col overflow-hidden rounded-[1.25rem] p-5 transition-transform duration-500 hover:-translate-y-1 sm:p-6 lg:rounded-[1.8rem] lg:p-[2.4rem] ${
      featured ? "bg-[var(--color-ink)] text-[var(--color-white)]" : "bg-[var(--color-white)] text-[var(--color-ink)]"
    }`}
  >
    {featured && <Glow className="-right-24 -top-24 size-64 lg:-right-[9rem] lg:-top-[9rem] lg:size-[22rem]" />}
    <Icon
      name="TbQuote"
      className={`absolute right-4 top-4 size-11 lg:right-[2rem] lg:top-[2rem] lg:size-[4.6rem] ${featured ? "text-[var(--color-aqua)] opacity-40" : "text-[var(--color-aqua-soft)]"}`}
      strokeWidth={1.3}
    />
    <Stars count={item.stars} label={fill(data.ratingLabel, { stars: item.stars })} className="size-4 lg:size-[1.5rem]" />
    <blockquote
      className={`mt-4 flex-1 lg:mt-[1.6rem] ${
        featured
          ? "font-display text-[1.1rem] font-medium leading-[1.5] tracking-[-0.01em] sm:text-[1.15rem] lg:text-[1.5rem] lg:leading-[2.3rem]"
          : "font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text)] lg:text-[1.15rem] lg:leading-[1.9rem]"
      }`}
    >
      “{item.quote}”
    </blockquote>
    <figcaption
      className={`mt-5 flex items-center gap-3 border-t pt-4 lg:mt-[2rem] lg:gap-[1rem] lg:border-t-[0.0625rem] lg:pt-[1.6rem] ${
        featured ? "border-[var(--color-glass-line)]" : "border-[var(--color-border)]"
      }`}
    >
      <span className={`relative block size-11 shrink-0 overflow-hidden rounded-full ring-2 lg:size-[4rem] lg:ring-[0.2rem] ${featured ? "ring-[var(--color-aqua)]" : "ring-[var(--color-aqua-soft)]"}`}>
        <Image src={item.image} alt={item.imageAlt} fill quality={90} sizes="(min-width: 1920px) 64px, (min-width: 1024px) 4vw, 2.75rem" className="object-cover" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[1rem] font-semibold tracking-[-0.02em] lg:text-[1.3rem]">{item.name}</span>
        <span className={`block font-sans text-[0.8rem] lg:text-[1rem] ${featured ? "text-[var(--color-white-70)]" : "text-[var(--color-text-muted)]"}`}>{item.role}</span>
        {service && (
          <span
            className={`mt-2 inline-block rounded-full px-2.5 py-1 font-sans text-[0.7rem] font-bold lg:mt-[0.6rem] lg:px-[0.85rem] lg:py-[0.35rem] lg:text-[0.85rem] ${
              featured ? "bg-[var(--color-glass)] text-[var(--color-aqua)]" : "bg-[var(--color-aqua-soft)] text-[var(--color-aqua-deep)]"
            }`}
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
 * A pale aqua panel. The heading on the left with the rating card on the right from 1024px up (a white pill: the three
 * reviewers' photos overlapping, the "4.9" in the aqua gradient, the stars and a short line). Under them the three
 * reviews side by side, the first one featured. Tablets: the featured review across the width, the other two side by
 * side under it; phones: one under the other. `services` gives each review the name of the service it booked.
 */
export const TestimonialsSection = ({ data, services = [] }: { data?: TestimonialsData; services?: ServiceItem[] }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} ${panelOuter}`}>
      <div className={`${panelInner} bg-[var(--color-bg-tint)]`}>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-[6rem]">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} breakAccent />
          <div
            data-reveal
            className="flex items-center gap-4 rounded-[1.5rem] bg-[var(--color-white)] p-4 pr-6 sm:w-fit lg:gap-[2rem] lg:rounded-full lg:p-[1.2rem] lg:pr-[3.2rem]"
          >
            <span aria-hidden="true" className="hidden -space-x-3 sm:flex lg:-space-x-[1.2rem]">
              {data.items.map((item) => (
                <span key={item.id} className="relative block size-11 overflow-hidden rounded-full ring-[3px] ring-[var(--color-white)] lg:size-[5.6rem] lg:ring-[0.3rem]">
                  <Image src={item.image} alt="" fill quality={90} sizes="(min-width: 1920px) 90px, (min-width: 1024px) 5vw, 2.75rem" className="object-cover" />
                </span>
              ))}
            </span>
            <span className={`w-fit font-display text-[2.6rem] font-semibold leading-none tracking-[-0.04em] lg:text-[5rem] ${accentText(false)}`}>{data.rating.toFixed(1)}</span>
            <span className="flex flex-col gap-1.5 lg:gap-[0.6rem]">
              <Stars count={Math.round(data.rating)} label={fill(data.ratingLabel, { stars: data.rating.toFixed(1) })} className="size-4 lg:size-[1.5rem]" />
              <span className="max-w-[14rem] font-sans text-[0.82rem] font-medium leading-snug text-[var(--color-text-soft)] lg:max-w-[22rem] lg:text-[1.2rem] lg:leading-[1.7rem]">
                {data.ratingText}
              </span>
            </span>
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 90} className={index === 0 ? "md:col-span-2 lg:col-span-1" : ""}>
              <Review item={item} data={data} service={services.find((service) => service.id === item.serviceId)} featured={index === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
