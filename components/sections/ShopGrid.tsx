"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { ShopItem, ShopData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { chooseProduct } from "@/components/ui/productEvents";

/**
 * One fish or tank as a white card: the photo (it zooms in a little on hover); under it the name, the size (a ruler) and the care level (a heartbeat) as
 * two soft chips, and after a dashed line the price (the old price struck through under it on offer) with a round
 * deep-sea "Enquire" button that turns aqua on hover. It leads to the enquiry form and picks this item there.
 * A card that appears after a filter change fades in.
 */
const ShopCard = ({ item, data }: { item: ShopItem; data: ShopData }) => (
  <li className="group flex flex-col rounded-[1.6rem] border border-[var(--color-border)] bg-[var(--color-white)] p-2 transition-[opacity,box-shadow,transform,border-color] duration-500 starting:translate-y-3 starting:opacity-0 hover:-translate-y-1.5 hover:border-[var(--color-white)] hover:shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] lg:rounded-[2.2rem] lg:border-[0.0625rem] lg:p-[1rem]">
    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-[var(--color-aqua-soft)] lg:rounded-[1.6rem]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        quality={90}
        sizes="(min-width: 1920px) 540px, (min-width: 1024px) 29vw, (min-width: 640px) 46vw, 92vw"
        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
      />
    </div>

    <div className="flex flex-1 flex-col px-3 pb-3 pt-4 lg:px-[1.6rem] lg:pb-[1.4rem] lg:pt-[2rem]">
      <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-ink)] lg:text-[2.1rem]">{item.title}</h3>
      <p className="mt-3 flex flex-wrap items-center gap-2 font-sans text-[0.8rem] font-semibold text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:gap-[0.8rem] lg:text-[1.15rem]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-bg-main)] px-2.5 py-1 lg:gap-[0.6rem] lg:px-[1rem] lg:py-[0.45rem]">
          <Icon name="TbRuler" className="size-4 shrink-0 text-[var(--color-aqua-deep)] lg:size-[1.4rem]" strokeWidth={1.8} />
          <span className="sr-only">{data.sizeLabel}: </span>
          {item.size}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-bg-main)] px-2.5 py-1 lg:gap-[0.6rem] lg:px-[1rem] lg:py-[0.45rem]">
          <Icon name="TbHeartbeat" className="size-4 shrink-0 text-[var(--color-aqua-deep)] lg:size-[1.4rem]" strokeWidth={1.8} />
          <span className="sr-only">{data.careLabel}: </span>
          {item.care}
        </span>
      </p>
      <div className="mt-auto pt-4 lg:pt-[1.8rem]">
        <div className="flex items-center justify-between gap-3 border-t border-dashed border-[var(--color-border-strong)] pt-4 lg:border-t-[0.0625rem] lg:pt-[1.8rem]">
          <p className="flex flex-col font-display text-[1.35rem] font-semibold leading-none tracking-[-0.02em] text-[var(--color-ink)] lg:text-[2.2rem]">
            {item.price}
            {item.oldPrice && <del className="mt-1 font-sans text-[0.8rem] font-medium tracking-normal text-[var(--color-text-muted)] lg:mt-[0.4rem] lg:text-[1.1rem]">{item.oldPrice}</del>}
          </p>
          <a
            href={data.detailsUrl}
            onClick={() => chooseProduct(item.title)}
            className="group/button inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[var(--color-ink)] pl-4 pr-1.5 font-sans text-[0.85rem] font-bold text-[var(--color-white)] transition-colors duration-300 hover:bg-[var(--color-aqua-deep)] lg:h-[4.4rem] lg:gap-[0.9rem] lg:pl-[1.8rem] lg:pr-[0.6rem] lg:text-[1.15rem]"
          >
            {data.detailsText}
            <span className="sr-only">: {item.title}</span>
            <span className="grid size-8 place-items-center rounded-full bg-[linear-gradient(110deg,var(--color-aqua),var(--color-sky))] text-[var(--color-ink)] lg:size-[3.2rem]">
              <Icon name="TbArrowUpRight" className="size-4 transition-transform duration-300 group-hover/button:rotate-45 lg:size-[1.4rem]" strokeWidth={2.2} />
            </span>
          </a>
        </div>
      </div>
    </div>
  </li>
);

/**
 * The heading (`children`) with the filter beside it from 1024px up: "All" and one pill per type on a white track, the
 * chosen one deep sea. Then the cards of the chosen type: three per row from 1024px up, two on tablets and one on
 * phones. "All" shows only the first two rows (ALL_LIMIT cards); the rest are found through their type's filter.
 * On narrow phones the filter scrolls sideways instead of wrapping.
 */
const ALL_LIMIT = 6;

export const ShopGrid = ({ data, children }: { data: ShopData; children: ReactNode }) => {
  const [active, setActive] = useState("all");
  const filters = [{ id: "all", title: data.allLabel }, ...data.categories];
  const items = active === "all" ? data.items.slice(0, ALL_LIMIT) : data.items.filter((item) => item.category === active);

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-[6rem]">
        {children}
        <div data-reveal className="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          <div role="group" aria-label={data.filterLabel} className="inline-flex gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-white)] p-1.5 lg:gap-[0.4rem] lg:border-[0.0625rem] lg:p-[0.6rem]">
            {filters.map((filter) => {
              const current = filter.id === active;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={current}
                  onClick={() => setActive(filter.id)}
                  className={`h-10 shrink-0 rounded-full px-5 font-sans text-[0.88rem] font-bold transition-colors duration-300 lg:h-[4.2rem] lg:px-[2.2rem] lg:text-[1.22rem] ${
                    current ? "bg-[var(--color-ink)] text-[var(--color-white)]" : "text-[var(--color-text-soft)] hover:bg-[var(--color-bg-tint)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {filter.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <ul data-reveal className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
        {items.map((item) => (
          <ShopCard key={item.id} item={item} data={data} />
        ))}
      </ul>
    </>
  );
};
