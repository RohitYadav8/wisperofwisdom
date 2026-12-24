import Link from "next/link";

import { Dots } from "../../components/lux/dots";
import { LiveArea } from "../../components/lux/live-area";
import { Aurora, Wave, container } from "../../components/lux/ui";
import { OpenBook } from "../product/product-description";

const particles = [
  [6, 24, 4, 11],
  [38, 66, 4, 13],
  [56, 22, 5, 10],
  [70, 62, 5, 12],
  [80, 14, 4, 9],
  [94, 48, 5, 14],
];

export function ShopBanner() {
  return (
    <LiveArea className="relative overflow-hidden [background:var(--lux-hero)]">
      <Aurora fade={false} />
      <Dots items={particles} />

      <div className={`${container} flex items-center justify-between gap-4 pb-14 pt-8 sm:pb-20 lg:pt-10`}>
        <div>
          <h1 className="wow-serif lux-rise text-[44px] font-semibold leading-none tracking-[-0.02em] [animation-duration:0.6s] sm:text-6xl">
            Shop
          </h1>
          <div aria-hidden="true" className="lux-rise [--d:0.1s] [animation-duration:0.6s]">
            <span className="lux-shop-rule mt-4 block h-[3px] w-24 rounded-full" />
          </div>
          <nav aria-label="Breadcrumb" className="wow-serif lux-rise mt-4 text-[15px] italic text-(--wow-muted) [--d:0.2s] [animation-duration:0.6s]">
            <Link href="/" className="lux-underline pb-0.5 hover:text-(--wow-ink)">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-(--wow-brand)">Shop</span>
          </nav>
        </div>

        <div aria-hidden="true" className="lux-rise relative mr-0 w-[132px] flex-none [--d:0.2s] [animation-duration:0.7s] sm:mr-6 sm:w-[210px] lg:w-[236px]">
          <div className="lux-spot absolute -inset-[30%]" />
          <OpenBook className="lux-shop-float relative h-auto w-full" />
        </div>
      </div>

      <Wave />
    </LiveArea>
  );
}
