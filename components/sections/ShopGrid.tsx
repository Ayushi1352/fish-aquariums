"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { ShopItem, ShopData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { chooseProduct } from "@/components/ui/productEvents";

/**
 * One fish or tank, like a page in a printed catalogue: the photo with softly rounded corners (it zooms in a little on
 * hover), the name with the price beside it (the old price struck through on offer), then an "Enquire" text link. The
 * whole card is that link: it leads to the enquiry form and picks this item there.
 */
const ShopCard = ({ item, data }: { item: ShopItem; data: ShopData }) => (
  <li className="group relative flex flex-col">
    <div className="relative aspect-[4/5] overflow-hidden rounded-[0.5rem] bg-[var(--color-aqua-soft)] lg:rounded-[0.75rem]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        quality={90}
        sizes="(min-width: 1920px) 540px, (min-width: 1024px) 29vw, (min-width: 640px) 46vw, 92vw"
        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
    </div>

    <div className="mt-4 flex items-baseline justify-between gap-4 lg:mt-[1.8rem] lg:gap-[2rem]">
      <h3 className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--color-ink)] lg:text-[1.75rem]">{item.title}</h3>
      <p className="shrink-0 text-right font-display text-[1.15rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[1.75rem]">
        {item.oldPrice && <del className="mr-2 font-sans text-[0.8rem] font-medium text-[var(--color-text-muted)] lg:mr-[0.8rem] lg:text-[1.1rem]">{item.oldPrice}</del>}
        {item.price}
      </p>
    </div>

    <a
      href={data.detailsUrl}
      onClick={() => chooseProduct(item.title)}
      className="mt-2 w-fit font-sans text-[0.9rem] font-semibold text-[var(--color-aqua-deep)] underline decoration-[var(--color-border-strong)] decoration-1 underline-offset-[0.3em] transition-colors duration-300 after:absolute after:inset-0 group-hover:decoration-[var(--color-aqua-deep)] lg:mt-[0.8rem] lg:text-[1.25rem]"
    >
      {data.detailsText}
      <span className="sr-only">: {item.title}</span>
      <Icon name="TbArrowRight" className="ml-1 inline-block size-[1em] align-[-0.125em] transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
    </a>
  </li>
);

/** The heading (`children`), then the fish and tanks: three per row from 1024px up, two on tablets and one on phones */
export const ShopGrid = ({ data, children }: { data: ShopData; children: ReactNode }) => (
  <>
    {children}

    <ul data-reveal className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-x-[3.2rem] lg:gap-y-[5.6rem]">
      {data.items.map((item) => (
        <ShopCard key={item.id} item={item} data={data} />
      ))}
    </ul>
  </>
);
