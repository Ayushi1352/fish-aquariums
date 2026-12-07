import type { CompanyData, ContactData, EnquiryFormData, ServiceItem, ShopItem } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Bubbles, Glow } from "@/components/ui/Bubbles";
import { external } from "@/components/ui/links";
import { panelInner, panelOuter, sectionScroll } from "@/components/ui/layout";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

/**
 * The last tank: a deep-sea panel with bubbles and two drifting glows. From 1024px up on the left the heading (light),
 * then "Visit or reach us" and the phone, e-mail, studio address and opening hours as glass tiles two by two (an aqua
 * gradient icon circle, the title and the value; a link tile's line turns aqua on hover and its arrow turns). On the
 * right a white card: the form's title, a short line and the consultation form; `services` fills its "Service" list and
 * `products` its "Fish or tank" list.
 * From 1024px up both columns are as tall as each other (the tiles stretch, or the form's message box grows), the
 * tiles show their icon beside the text, and the whole panel is short enough to fit on one screen.
 * Phones and tablets: the heading and tiles first (two by two from 640px), the form under them.
 */
export const ContactSection = ({
  data,
  form,
  services = [],
  products = [],
  company,
}: {
  data?: ContactData;
  form?: EnquiryFormData;
  services?: ServiceItem[];
  products?: ShopItem[];
  company: CompanyData;
}) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`${sectionScroll} ${panelOuter}`}>
      <div className={`${panelInner} grid gap-10 bg-[var(--color-ink)] lg:grid-cols-[1fr_54rem] lg:gap-[6rem] lg:py-[4.2rem]`}>
        <Glow className="-left-32 -top-32 size-[26rem] lg:-left-[16rem] lg:-top-[18rem] lg:size-[56rem]" />
        <Glow tone="sky" className="-bottom-40 right-1/3 size-[22rem] lg:-bottom-[24rem] lg:size-[48rem]" />
        <Bubbles count={9} />

        <div className="flex min-w-0 flex-col">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent tone="light" />

          <h3 data-reveal className="mt-9 font-sans text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--color-aqua)] lg:mt-[1.8rem] lg:text-[1rem]">
            {data.info.title}
          </h3>
          <ul data-reveal className="mt-4 grid gap-3 sm:grid-cols-2 lg:mt-[0.9rem] lg:flex-1 lg:auto-rows-fr lg:gap-[0.9rem]">
            {company.contactItems.map((item) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(110deg,var(--color-aqua),var(--color-sky))] text-[var(--color-ink)] lg:size-[3rem]">
                    <Icon name={item.icon} className="size-5 lg:size-[1.4rem]" strokeWidth={1.8} />
                  </span>
                  <span className="block min-w-0 lg:pr-[1.2rem]">
                    <span className="mt-4 block font-sans text-[0.8rem] font-medium text-[var(--color-white-70)] lg:mt-0 lg:text-[0.95rem]">{item.title}</span>
                    <span className="mt-0.5 block whitespace-pre-line font-sans text-[0.95rem] font-bold text-[var(--color-white)] lg:mt-[0.1rem] lg:text-[1.05rem] lg:leading-[1.5rem]">
                      {item.lines.join("\n")}
                    </span>
                  </span>
                  {item.url && (
                    <Icon
                      name="TbArrowUpRight"
                      className="absolute right-4 top-4 size-5 text-[var(--color-white-70)] transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-[var(--color-aqua)] lg:right-[1.1rem] lg:top-[1.1rem] lg:size-[1.3rem]"
                      strokeWidth={2}
                    />
                  )}
                </>
              );
              const tile =
                "group relative block h-full rounded-[1.25rem] border border-[var(--color-glass-line)] bg-[var(--color-glass)] p-4 backdrop-blur-md transition-colors duration-300 sm:p-5 lg:flex lg:items-center lg:gap-[1.1rem] lg:rounded-[1.4rem] lg:border-[0.0625rem] lg:px-[1.4rem] lg:py-[1rem]";
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className={`${tile} hover:border-[var(--color-aqua)]`}>
                      {content}
                    </a>
                  ) : (
                    <p className={tile}>{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal className="rounded-[1.5rem] bg-[var(--color-white)] p-5 shadow-[0_3rem_6rem_-3rem_var(--color-abyss)] sm:p-8 lg:flex lg:flex-col lg:rounded-[2.4rem] lg:px-[3rem] lg:py-[2.4rem]">
          <h3 className="font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--color-ink)] sm:text-[1.85rem] lg:text-[2.1rem]">{data.form.title}</h3>
          <p className="mt-2 font-sans text-[0.95rem] text-[var(--color-text-soft)] lg:mt-[0.3rem] lg:text-[1.2rem]">{data.form.text}</p>
          {form && <EnquiryForm data={form} services={services} products={products} />}
        </div>
      </div>
    </section>
  );
};
