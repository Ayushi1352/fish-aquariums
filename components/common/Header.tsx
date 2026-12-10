"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/buttonStyles";
import { sectionId, useActiveSection } from "@/components/ui/useActiveSection";

/**
 * A floating pill-shaped bar inside the top of the hero panel. Over the dark hero it is see-through glass with the white
 * logo and white links; once the page scrolls (or the phone menu opens) it sticks to the top edge as a full-width frosted white bar with the
 * dark logo (the two logos cross-fade) and a soft shadow. The logo on the left, the links in the middle, the aqua
 * "Book a Visit" pill on the right. The current section's link gets a small glowing aqua dot under it; on the contact
 * section (which has the button instead of a link) no link is marked and the button gets a ring.
 * Phones and tablets get a round menu button that opens the links in a white panel under the bar (two columns from 640px).
 */
export const Header = ({ data, company }: { data?: HeaderData; company: CompanyData }) => {
  // the button's section is watched too, so reaching it clears the last link's mark instead of keeping it
  const active = useActiveSection(data ? [...data.navLinks.map((link) => link.url), data.buttonUrl] : []);
  const buttonCurrent = data ? sectionId(data.buttonUrl) === active : false;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  /** The logo scrolls back to the top and drops any "#section" from the address bar, without reloading the page */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 z-40 transition-[top,padding] duration-500 ${solid ? "top-0 px-0" : "top-4 px-4 sm:px-6 md:px-8 lg:top-[4rem] lg:px-[max(4.4rem,calc((100%-111.2rem)/2))]"}`}
    >
      {/* once the page scrolls the pill flattens into a full-width bar stuck to the top, its content in line with the page's
          (past 1920px the bar still spans the screen; the pill and the bar's content stay on the 1920px canvas, centred) */}
      <div
        className={`flex h-16 items-center gap-4 border backdrop-blur-xl transition-[background-color,box-shadow,border-color,border-radius,padding] duration-500 lg:h-[6.4rem] lg:border-[0.0625rem] ${
          solid
            ? "rounded-none border-x-transparent border-b-[var(--color-border)] border-t-transparent bg-[var(--color-glass-light)] pl-5 pr-3 shadow-[0_1.2rem_3rem_-1.6rem_var(--color-shadow-strong)] sm:pl-8 sm:pr-6 md:px-10 lg:px-[max(8rem,calc((100%-104rem)/2))]"
            : "rounded-full border-[var(--color-glass-line)] bg-[var(--color-glass)] pl-5 pr-2 sm:pl-6 lg:pl-[2.8rem] lg:pr-[0.8rem]"
        }`}
      >
        <Link href={data.logoUrl} onClick={goHome} aria-label={data.homeLabel} className="relative shrink-0 transition-opacity duration-300 hover:opacity-80">
          <Logo company={company} className={`text-[0.95rem] transition-opacity duration-500 lg:text-[1.5rem] ${solid ? "opacity-100" : "opacity-0"}`} />
          <Logo
            company={company}
            tone="light"
            className={`absolute left-0 top-0 text-[0.95rem] transition-opacity duration-500 lg:text-[1.5rem] ${solid ? "opacity-0" : "opacity-100"}`}
          />
        </Link>

        <nav aria-label={data.mainNavLabel} className="mx-auto hidden items-center gap-[0.4rem] lg:flex">
          {data.navLinks.map((link) => {
            const current = sectionId(link.url) === active;
            return (
              <a
                key={link.id}
                href={link.url}
                aria-current={current ? "location" : undefined}
                className={`relative whitespace-nowrap rounded-full px-[1.4rem] pb-[1.2rem] pt-[0.8rem] font-sans text-[1.2rem] font-semibold leading-none transition-colors duration-300 after:absolute after:bottom-[0.15rem] after:left-1/2 after:size-[0.45rem] after:-translate-x-1/2 after:rounded-full after:bg-[var(--color-aqua)] after:shadow-[0_0_0.8rem_var(--color-aqua)] after:transition-[opacity,transform] after:duration-300 ${
                  current ? "after:scale-100 after:opacity-100" : "after:scale-0 after:opacity-0"
                } ${
                  solid
                    ? current
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-text-soft)] hover:bg-[var(--color-bg-tint)] hover:text-[var(--color-ink)]"
                    : current
                      ? "text-[var(--color-white)]"
                      : "text-[var(--color-white-70)] hover:bg-[var(--color-glass)] hover:text-[var(--color-white)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={data.buttonUrl}
            aria-current={buttonCurrent ? "location" : undefined}
            className={`${buttonClass} h-12 gap-2 px-5 text-[0.9rem] max-sm:hidden lg:h-[4.8rem] lg:gap-[0.7rem] lg:px-[2.2rem] lg:text-[1.2rem] ${
              buttonCurrent ? "ring-2 ring-[var(--color-aqua)] ring-offset-2 ring-offset-[var(--color-white)] lg:ring-[0.15rem] lg:ring-offset-[0.2rem]" : ""
            }`}
          >
            {data.buttonText}
            <Icon name="TbArrowRight" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} strokeWidth={2.2} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? data.closeMenuLabel : data.openMenuLabel}
            className={`grid size-12 place-items-center rounded-full transition-colors duration-300 lg:hidden ${
              solid ? "bg-[var(--color-ink)] text-[var(--color-white)] hover:bg-[var(--color-aqua-deep)]" : "bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-aqua)]"
            }`}
          >
            <Icon name={open ? "TbX" : "TbMenu2"} className="size-6" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* the page behind the open menu is dimmed, a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-[var(--color-overlay)] backdrop-blur-sm transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      {/* phones and tablets: a white panel under the bar, only as tall as its links */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`absolute inset-x-4 top-full mt-2 grid max-h-[calc(100dvh-6rem)] overflow-hidden rounded-[1.75rem] bg-[var(--color-white)] shadow-[0_1.25rem_3rem_-1.25rem_var(--color-shadow-strong)] transition-[grid-template-rows,opacity] duration-500 sm:inset-x-6 md:inset-x-8 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-y-auto">
          <ul className="grid gap-1 p-3 sm:grid-cols-2 sm:p-4">
            {data.navLinks.map((link) => {
              const current = sectionId(link.url) === active;
              return (
                <li key={link.id}>
                  <a
                    href={link.url}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "location" : undefined}
                    className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 font-sans text-[1rem] font-semibold transition-colors ${
                      current ? "bg-[var(--color-aqua-soft)] text-[var(--color-ink)]" : "text-[var(--color-ink)] hover:bg-[var(--color-bg-tint)]"
                    }`}
                  >
                    {link.label}
                    <Icon name="TbArrowRight" className="size-4 text-[var(--color-aqua-deep)] transition-transform group-hover:translate-x-1" strokeWidth={2.2} />
                  </a>
                </li>
              );
            })}
            <li className="pt-2 sm:hidden">
              <a href={data.buttonUrl} onClick={() => setOpen(false)} className={`${buttonClass} h-12 w-full gap-2 text-base`}>
                {data.buttonText}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5`} strokeWidth={2.2} />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
