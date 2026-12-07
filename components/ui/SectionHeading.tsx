import { accentText } from "@/components/ui/layout";

/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/**
 * Size of every section title on phones and tablets (it shrinks with the screen so each of its two lines, the title
 * and the highlighted words, fits on one line: the longest is about 13.5 times the font size wide); from 1024px up the
 * canvas size
 */
const titleSize =
  "text-[length:min(2.4rem,calc((100vw-2.5rem)/13.6))] leading-[1.08] sm:text-[length:min(3.2rem,calc((100vw-4rem)/13.6))] lg:text-[5rem] lg:leading-[5.4rem]";

/** Size of the text under a title */
const introSize = "text-base leading-[1.7] sm:text-[1.05rem] lg:text-[1.45rem] lg:leading-[2.4rem]";

type SectionLabelProps = {
  label: string;
  light: boolean;
};

/**
 * Small spaced capitals after a glowing aqua dot, on a pill: "• OUR SERVICES". Always one line: on phones every label
 * shares one size that shrinks with the screen, so the longest (the hero's) still fits. A white pill with a thin line and deep
 * aqua text on the pearl page, a glass pill with aqua text on the dark panels.
 */
export const SectionLabel = ({ label, light }: SectionLabelProps) => (
  <p
    className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 whitespace-nowrap font-sans text-[length:min(0.72rem,calc((100vw-6rem)/29))] font-bold uppercase leading-none tracking-[0.14em] sm:text-[0.76rem] sm:tracking-[0.18em] lg:gap-[0.9rem] lg:border-[0.0625rem] lg:px-[1.4rem] lg:py-[0.85rem] lg:text-[1.02rem] ${
      light
        ? "border-[var(--color-glass-line)] bg-[var(--color-glass)] text-[var(--color-aqua)] backdrop-blur-md"
        : "border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-aqua-deep)]"
    }`}
  >
    <span aria-hidden="true" className="size-1.5 shrink-0 animate-[dot-pulse_2.4s_ease-out_infinite] rounded-full bg-[var(--color-aqua)] lg:size-[0.6rem]" />
    {label}
  </p>
);

type Props = {
  label: string;
  titleTop: string;
  titleAccent: string;
  description?: string;
  align?: "left" | "center" | "split";
  /** the highlighted words on a line of their own from 1024px up too (phones and tablets always break before them) */
  breakAccent?: boolean;
  /** "light" on the dark panels, "dark" on the pearl page */
  tone?: "light" | "dark";
};

/**
 * A section's label, its grotesk title (the highlighted words in an aqua gradient) and the intro text: on the left,
 * centred, or "split" (from 1024px up the title on the left and the intro on the right, level with the title's foot)
 */
export const SectionHeading = ({ label, titleTop, titleAccent, description, align = "left", breakAccent = false, tone = "dark" }: Props) => {
  const center = align === "center";
  const split = align === "split";
  const light = tone === "light";
  return (
    <div
      data-reveal
      className={
        center
          ? "mx-auto flex max-w-[44rem] flex-col items-center text-center lg:max-w-[90rem]"
          : split
            ? "lg:grid lg:grid-cols-[1fr_38rem] lg:items-end lg:gap-[6rem]"
            : ""
      }
    >
      <div>
        <SectionLabel label={label} light={light} />
        <h2
          className={`mt-5 text-balance font-display font-semibold tracking-[-0.035em] lg:mt-[2rem] ${titleSize} ${light ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}
        >
          {titleTop}{" "}
          <span className={`${breakAccent ? "block" : "block lg:inline"} w-fit ${center ? "mx-auto" : ""} ${accentText(light)}`}>{titleAccent}</span>
        </h2>
      </div>
      {description && (
        <p
          className={`mt-4 font-sans ${introSize} ${
            center ? "max-w-[40rem] lg:mt-[1.6rem] lg:max-w-[64rem]" : split ? "max-w-[40rem] lg:mt-0 lg:max-w-none lg:pb-[0.6rem]" : "max-w-[40rem] lg:mt-[1.6rem] lg:max-w-[58rem]"
          } ${light ? "text-[var(--color-white-70)]" : "text-[var(--color-text-soft)]"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
