/*
  The page is pearl white with rounded deep-sea "tanks" (panels) set into it. Content on the page and content inside a
  panel start at the same distance from the screen's edge: 20px on phones, 32px from 640px, 40px from 768px and 128px
  on a 1920px canvas (the panel's own inset plus its inner padding add up to the page's side space).
  Past 1920px (a wider screen, or the browser zoomed out) the pearl page and the panels keep filling the screen, but
  the content stays 104rem wide and centred: the side space is the larger of its 1920px size and half of what is left.
*/

/** Side space of a section's content on the pearl page */
export const pageX = "px-5 sm:px-8 md:px-10 lg:px-[max(8rem,calc((100%-104rem)/2))]";

/** The space between a panel and the screen's edges (on the section around it) */
export const panelOuter = "px-2 sm:px-3 md:px-4 lg:px-[2.4rem]";

/** The panel itself: rounded, clipped (for its glows and bubbles), the section gap above and below its content */
export const panelInner =
  "relative isolate overflow-hidden rounded-[1.75rem] px-3 py-[var(--section-gap)] sm:rounded-[2.2rem] sm:px-5 md:px-6 lg:rounded-[3.2rem] lg:px-[max(5.6rem,calc((100%-104rem)/2))]";

/** A menu link stops the section just under the floating header */
export const sectionScroll = "scroll-mt-20 lg:scroll-mt-[8rem]";

/** Highlighted title words: an aqua to sky blue gradient (bright on the dark panels, deeper on the pearl page) */
export const accentText = (light: boolean) =>
  `bg-clip-text pb-[0.06em] text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone] ${
    light
      ? "bg-[linear-gradient(100deg,var(--color-aqua),var(--color-sky))]"
      : "bg-[linear-gradient(100deg,var(--color-aqua-deep),var(--color-sky-deep))]"
  }`;

/**
 * A catalogue-style section title (Shop, About): deep-sea ink with its second line in a muted ink, no gradient. It
 * shrinks with the screen on phones and tablets so each line fits; from 1024px up the canvas size.
 */
export const catalogTitle =
  "font-display text-[length:min(2.4rem,calc((100vw-2.5rem)/13.6))] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--color-ink)] sm:text-[length:min(3.2rem,calc((100vw-4rem)/13.6))] lg:text-[5rem] lg:leading-[5.4rem]";

/** Size of every description on the page (the hero's, each section's intro and the reviews): one size everywhere */
export const descriptionSize = "text-[1rem] leading-[1.7] sm:text-[1.1rem] lg:text-[1.55rem] lg:leading-[2.55rem]";

/** The intro under or beside a catalogue-style title */
export const catalogIntro = `font-sans text-[var(--color-text-soft)] ${descriptionSize}`;
