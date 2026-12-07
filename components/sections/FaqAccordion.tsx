"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * The questions as white cards, one under the other. One answer is open at a time (the first one to start with): its
 * card gets an aqua ring and a soft shadow, its number fills deep sea with an aqua figure, the plus in its circle turns
 * into a cross on the aqua gradient, and the answer slides open under the question (grid row 0fr → 1fr, so it opens at
 * its own height).
 */
export const FaqAccordion = ({ items }: { items: FaqItem[] }) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <ul data-reveal className="flex flex-col gap-3 lg:flex-1 lg:justify-between lg:gap-[1rem]">
      {items.map((item, index) => {
        const expanded = open === item.id;
        const buttonId = `${baseId}-${item.id}-question`;
        const panelId = `${baseId}-${item.id}-answer`;
        return (
          <li
            key={item.id}
            className={`rounded-[1.4rem] border bg-[var(--color-white)] transition-[border-color,box-shadow] duration-500 lg:rounded-[2rem] lg:border-[0.0625rem] ${
              expanded
                ? "border-[var(--color-aqua)] shadow-[0_2rem_3.6rem_-2.4rem_var(--color-shadow-strong)]"
                : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : item.id)}
                className="group flex w-full items-center gap-3.5 p-4 text-left sm:gap-4 sm:p-5 lg:gap-[1.6rem] lg:px-[2rem] lg:py-[1.5rem]"
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full font-display text-[0.9rem] font-semibold transition-colors duration-300 lg:size-[3.4rem] lg:text-[1.15rem] ${
                    expanded ? "bg-[var(--color-ink)] text-[var(--color-aqua)]" : "bg-[var(--color-bg-tint)] text-[var(--color-text-soft)]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-aqua-deep)] sm:text-[1.15rem] lg:text-[1.5rem]">
                  {item.question}
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color] duration-300 lg:size-[3.2rem] ${
                    expanded ? "bg-[linear-gradient(110deg,var(--color-aqua),var(--color-sky))] text-[var(--color-ink)]" : "bg-[var(--color-bg-main)] text-[var(--color-ink)]"
                  }`}
                >
                  <Icon name="TbPlus" className={`size-4 transition-transform duration-500 lg:size-[1.4rem] ${expanded ? "rotate-[135deg]" : ""}`} strokeWidth={2.2} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className={`min-h-0 overflow-hidden transition-[visibility] duration-500 ${expanded ? "visible" : "invisible"}`}>
                <p className="pb-5 pl-[4.25rem] pr-5 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] sm:pl-[4.75rem] sm:pr-16 lg:pb-[1.8rem] lg:pl-[7rem] lg:pr-[6.8rem] lg:text-[1.2rem] lg:leading-[1.95rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
