import type { FaqData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Bubbles, Glow } from "@/components/ui/Bubbles";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { pageX, sectionScroll } from "@/components/ui/layout";

/**
 * On the pearl page. From 1024px up the heading on the left with the help card under it, and the question cards on
 * the right. The help card is a small deep-sea tank: bubbles, an aqua
 * glow, an aqua icon on a glass circle, the title, a short line and the aqua button to the contact form.
 * Phones and tablets: the heading, the questions, then the help card.
 */
export const FaqSection = ({ data }: { data?: FaqData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} py-[var(--section-gap)]`}>
      <div className={`grid gap-8 ${pageX} lg:grid-cols-[48rem_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-[8rem] lg:gap-y-[4rem]`}>
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent />

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <FaqAccordion items={data.items} />
        </div>

        <div data-reveal>
          <div className="relative isolate overflow-hidden rounded-[1.5rem] bg-[var(--color-ink)] p-6 sm:p-8 lg:rounded-[2.4rem] lg:p-[3.6rem]">
            <Glow className="-right-16 -top-16 size-56 lg:-right-[8rem] lg:-top-[8rem] lg:size-[26rem]" />
            <Bubbles count={5} />
            <span className="grid size-12 place-items-center rounded-full border border-[var(--color-glass-line)] bg-[var(--color-glass)] text-[var(--color-aqua)] lg:size-[5rem] lg:border-[0.0625rem]">
              <Icon name={data.help.icon} className="size-6 lg:size-[2.3rem]" strokeWidth={1.7} />
            </span>
            <h3 className="mt-5 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--color-white)] lg:mt-[2.2rem] lg:text-[2.6rem]">{data.help.title}</h3>
            <p className="mt-2 max-w-[30rem] font-sans text-[0.95rem] leading-[1.65] text-[var(--color-white-70)] lg:mt-[0.9rem] lg:max-w-[40rem] lg:text-[1.3rem] lg:leading-[2.1rem]">
              {data.help.text}
            </p>
            <a href={data.help.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 lg:mt-[2.8rem]`}>
              {data.help.buttonText}
              <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
