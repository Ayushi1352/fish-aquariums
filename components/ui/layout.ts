/*
  The page is pearl white with rounded deep-sea "tanks" (panels) set into it. Content on the page and content inside a
  panel start at the same distance from the screen's edge: 20px on phones, 32px from 640px, 40px from 768px and 128px
  on a 1920px canvas (the panel's own inset plus its inner padding add up to the page's side space).
*/

/** Side space of a section's content on the pearl page */
export const pageX = "px-5 sm:px-8 md:px-10 lg:px-[8rem]";

/** The space between a panel and the screen's edges (on the section around it) */
export const panelOuter = "px-2 sm:px-3 md:px-4 lg:px-[2.4rem]";

/** The panel itself: rounded, clipped (for its glows and bubbles), the section gap above and below its content */
export const panelInner =
  "relative isolate overflow-hidden rounded-[1.75rem] px-3 py-[var(--section-gap)] sm:rounded-[2.2rem] sm:px-5 md:px-6 lg:rounded-[3.2rem] lg:px-[5.6rem]";

/** A menu link stops the section just under the floating header */
export const sectionScroll = "scroll-mt-20 lg:scroll-mt-[8rem]";

/** Highlighted title words: an aqua to sky blue gradient (bright on the dark panels, deeper on the pearl page) */
export const accentText = (light: boolean) =>
  `bg-clip-text pb-[0.06em] text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone] ${
    light
      ? "bg-[linear-gradient(100deg,var(--color-aqua),var(--color-sky))]"
      : "bg-[linear-gradient(100deg,var(--color-aqua-deep),var(--color-sky-deep))]"
  }`;
