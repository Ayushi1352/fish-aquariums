import type { ProcessData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageX, sectionScroll } from "@/components/ui/layout";

/**
 * On the pearl page: the centred heading, then the four steps as white cards, four in a row from 1024px up, two on
 * tablets, one on phones. Each card: an aqua icon on a pale aqua circle, the step number large and outlined in its top
 * right corner, the title and the text. From 1024px up a small aqua arrow chip sits between two cards, like a path
 * through the build. On hover the card lifts, its icon circle fills deep sea and an aqua line grows along its foot.
 */
export const ProcessSection = ({ data }: { data?: ProcessData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={sectionScroll} style={{ paddingBlock: "calc(var(--section-gap) * 0.75)" }}>
      <div className={pageX}>
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="center" breakAccent />

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[3.2rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className="group relative rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-white)] p-5 transition-[transform,box-shadow] duration-500 before:absolute before:bottom-0 before:left-[10%] before:h-1 before:w-0 before:rounded-full before:bg-[linear-gradient(90deg,var(--color-aqua),var(--color-sky))] before:transition-[width] before:duration-700 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] hover:before:w-[80%] lg:rounded-[2.2rem] lg:border-[0.0625rem] lg:p-[2.6rem] lg:before:h-[0.3rem]"
            >
              <span
                aria-hidden="true"
                className="absolute right-5 top-3 font-display text-[3.4rem] font-bold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_var(--color-border-strong)] transition-[-webkit-text-stroke-color] duration-500 group-hover:[-webkit-text-stroke-color:var(--color-aqua-deep)] lg:right-[2.6rem] lg:top-[2rem] lg:text-[6.4rem] lg:[-webkit-text-stroke-width:0.125rem]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="grid size-14 place-items-center rounded-full bg-[var(--color-aqua-soft)] text-[var(--color-aqua-deep)] transition-colors duration-500 group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-aqua)] lg:size-[6rem]">
                <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" strokeWidth={1.7} />
              </span>
              <h3 className="text-balance mt-4 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-ink)] lg:mt-[2.2rem] lg:text-[2.1rem]">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.3rem] lg:leading-[2.1rem]">{item.text}</p>
              {index < data.items.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-[3.2rem] top-[4rem] z-10 hidden size-[3.2rem] place-items-center rounded-full border-[0.3rem] border-[var(--color-bg-main)] bg-[linear-gradient(110deg,var(--color-aqua),var(--color-sky))] text-[var(--color-ink)] lg:grid"
                >
                  <Icon name="TbArrowRight" className="size-[1.4rem]" strokeWidth={2.4} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
