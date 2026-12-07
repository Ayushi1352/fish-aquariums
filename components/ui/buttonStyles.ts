/** Shared shape of the buttons (pills): height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize = "h-12 gap-2 px-6 text-[0.95rem] lg:h-[4.8rem] lg:gap-[0.8rem] lg:px-[2.6rem] lg:text-[1.3rem]";

/**
 * The main button ("Explore the Shop", the header's "Book a Visit", the form button): an aqua to sky blue pill with
 * deep-sea text and a soft aqua glow under it; on hover it lifts a little, brightens and the glow grows
 */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[linear-gradient(110deg,var(--color-aqua),var(--color-sky))] font-sans font-bold text-[var(--color-ink)] shadow-[0_1rem_2.2rem_-1rem_var(--color-glow)] transition-[transform,box-shadow,filter] duration-300 hover:-translate-y-0.5 hover:shadow-[0_1.4rem_2.8rem_-0.9rem_var(--color-glow)] hover:brightness-110 disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0";

/** See-through glass pill on the dark panels ("Book a Free Consultation" in the hero): turns white on hover */
export const ghostButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[var(--color-glass-line)] bg-[var(--color-glass)] font-sans font-bold text-[var(--color-white)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)] lg:border-[0.0625rem]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
