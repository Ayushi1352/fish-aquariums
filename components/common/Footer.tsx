import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Bubbles, Glow } from "@/components/ui/Bubbles";
import { external } from "@/components/ui/links";
import { panelOuter } from "@/components/ui/layout";
import { fill } from "@/components/ui/text";

/** Fills `{year}` in the copyright line; cached so the footer can still be prerendered. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

/**
 * The deepest tank, the same section gap under the contact panel as between every other section: abyss blue with a few bubbles and a soft aqua glow. From 1024px up
 * four columns: the light logo, a short line about the brand and the social links as glass circles (aqua on hover); the
 * two columns of the header menu's links (`links`, split by templates.json → Footer.linkGroups); and the contact details
 * that Footer.contactIds picks. Each column title is in small aqua capitals. Last, after a thin line, the copyright.
 * Phones: the brand first, the two link columns side by side, then the contact details; tablets: the brand across the
 * width, then the links and contact details as three columns.
 */
export const Footer = async ({ data, company, links = [] }: { data?: FooterData; company: CompanyData; links?: LinkItem[] }) => {
  if (!data) return null;
  const [copyrightStart, copyrightEnd = ""] = fill(data.copyrightText, {
    year: await currentYear(),
  }).split("{poweredBy}");
  const contactItems = data.contactIds.flatMap((id) => company.contactItems.filter((item) => item.id === id));
  const heading = "font-sans text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[var(--color-aqua)] lg:text-[1.08rem]";
  const linkClass = "font-sans text-[0.95rem] text-[var(--color-white-70)] transition-colors hover:text-[var(--color-white)] lg:text-[1.3rem]";

  return (
    <footer className={`${panelOuter} pb-2 sm:pb-3 md:pb-4 lg:pb-[2.4rem]`} style={{ paddingTop: "var(--section-gap)" }}>
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[var(--color-abyss)] px-3 text-[var(--color-white)] sm:rounded-[2.2rem] sm:px-5 md:px-6 lg:rounded-[3.2rem] lg:px-[max(5.6rem,calc((100%-104rem)/2))]">
        <Glow className="-right-32 -top-40 size-[24rem] lg:-right-[14rem] lg:-top-[24rem] lg:size-[50rem]" />
        <Bubbles count={6} />

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-10 pt-12 md:grid-cols-3 md:gap-x-10 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.2fr] lg:gap-x-[6rem] lg:pb-[3.6rem] lg:pt-[4.4rem]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Logo company={company} tone="light" className="text-[1rem] lg:text-[1.7rem]" />
            <p className="mt-5 max-w-[30rem] font-sans text-[0.95rem] leading-[1.7] text-[var(--color-white-70)] lg:mt-[1.4rem] lg:max-w-[46rem] lg:text-[1.2rem] lg:leading-[1.9rem]">
              {data.description}
            </p>
            <ul aria-label={data.socialLabel} className="mt-6 flex gap-2.5 lg:mt-[1.8rem] lg:gap-[0.9rem]">
              {data.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    {...external(link.url)}
                    aria-label={link.label}
                    className="grid size-11 place-items-center rounded-full border border-[var(--color-glass-line)] bg-[var(--color-glass)] text-[var(--color-white)] transition-[background-color,color,transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-aqua)] hover:bg-[var(--color-aqua)] hover:text-[var(--color-ink)] lg:size-[3.8rem] lg:border-[0.0625rem]"
                  >
                    <Icon name={link.icon} className="size-4 lg:size-[1.5rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {data.linkGroups.map((group) => (
            <nav key={group.id} aria-label={group.title}>
              <h2 className={heading}>{group.title}</h2>
              <ul className="mt-4 flex flex-col gap-3 lg:mt-[1.4rem] lg:gap-[0.9rem]">
                {group.linkIds
                  .flatMap((id) => links.filter((link) => link.id === id))
                  .map((link) => (
                    <li key={link.id}>
                      <a href={link.url} className={`group inline-flex items-center gap-1.5 lg:gap-[0.6rem] ${linkClass}`}>
                        {link.label}
                        <Icon
                          name="TbArrowUpRight"
                          className="size-3.5 -translate-x-1 text-[var(--color-aqua)] opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 lg:size-[1.2rem]"
                          strokeWidth={2.2}
                        />
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h2 className={heading}>{data.contactTitle}</h2>
            <ul className="mt-4 flex flex-col gap-3.5 lg:mt-[1.4rem] lg:gap-[1rem]">
              {contactItems.map((item) => {
                const value = item.lines.join("\n");
                const content = (
                  <>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-glass-line)] bg-[var(--color-glass)] text-[var(--color-aqua)] lg:size-[3.2rem] lg:border-[0.0625rem]">
                      <Icon name={item.icon} className="size-4 lg:size-[1.5rem]" strokeWidth={1.8} />
                    </span>
                    <span className="whitespace-pre-line">{value}</span>
                  </>
                );
                return (
                  <li key={item.id}>
                    {item.url ? (
                      <a href={item.url} {...external(item.url)} aria-label={`${item.title}: ${value}`} className={`flex items-center gap-3 lg:gap-[1.2rem] ${linkClass}`}>
                        {content}
                      </a>
                    ) : (
                      <p className="flex items-center gap-3 font-sans text-[0.95rem] text-[var(--color-white-70)] lg:gap-[1.2rem] lg:text-[1.3rem]">{content}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--color-glass-line)] py-6 lg:border-t-[0.0625rem] lg:py-[1.8rem]">
          <p className="text-center font-sans text-[0.85rem] text-[var(--color-white-70)] lg:text-[1.15rem]">
            {copyrightStart}
            <a
              href={data.poweredBy.url}
              {...external(data.poweredBy.url)}
              className="font-semibold text-[var(--color-white)] underline-offset-4 transition-colors hover:text-[var(--color-aqua)] hover:underline"
            >
              {data.poweredBy.label}
            </a>
            {copyrightEnd}
          </p>
        </div>
      </div>
    </footer>
  );
};
