/*
  Where each bubble rises: its distance from the left (% of the panel), its size (rem), how long it takes to reach
  the top (s) and how far into its climb it is on load (s, so the bubbles are spread out from the start).
*/
const bubbles = [
  { left: 4, size: 0.55, duration: 15, offset: 3 },
  { left: 11, size: 1.1, duration: 19, offset: 11 },
  { left: 19, size: 0.4, duration: 12, offset: 7 },
  { left: 28, size: 0.75, duration: 17, offset: 1 },
  { left: 41, size: 0.45, duration: 13, offset: 9 },
  { left: 53, size: 0.9, duration: 21, offset: 15 },
  { left: 64, size: 0.5, duration: 14, offset: 5 },
  { left: 72, size: 1.3, duration: 23, offset: 12 },
  { left: 81, size: 0.6, duration: 16, offset: 2 },
  { left: 89, size: 0.85, duration: 18, offset: 8 },
  { left: 96, size: 0.45, duration: 13, offset: 4 },
];

/**
 * Small glassy bubbles that drift up through a dark panel, behind its content (the panel needs `relative isolate
 * overflow-hidden`). Each one rides a full-height column that slides from the bottom to the top, so the climb always
 * matches the panel's height. Hidden for visitors who ask for reduced motion.
 */
export const Bubbles = ({ count = bubbles.length }: { count?: number }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 motion-reduce:hidden">
    {bubbles.slice(0, count).map((bubble) => (
      <span
        key={bubble.left}
        className="absolute inset-y-0 w-0 animate-[bubble-rise_linear_infinite]"
        style={{ left: `${bubble.left}%`, animationDuration: `${bubble.duration}s`, animationDelay: `-${bubble.offset}s` }}
      >
        <span
          className="absolute left-0 top-0 block animate-[bubble-sway_3.6s_ease-in-out_infinite] rounded-full border border-[var(--color-glass-line)] bg-[radial-gradient(circle_at_32%_30%,var(--color-white-70),var(--color-glass)_55%)]"
          style={{ width: `${bubble.size}rem`, height: `${bubble.size}rem` }}
        />
      </span>
    ))}
  </div>
);

/** A large soft glow (aqua or sky blue) that drifts slowly behind a dark panel's content; placed by `className` */
export const Glow = ({ tone = "aqua", className }: { tone?: "aqua" | "sky"; className: string }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute -z-10 animate-[glow-drift_18s_ease-in-out_infinite] rounded-full blur-3xl motion-reduce:animate-none lg:blur-[8rem] ${
      tone === "sky" ? "bg-[var(--color-glow-sky)]" : "bg-[var(--color-glow)]"
    } ${className}`}
  />
);
