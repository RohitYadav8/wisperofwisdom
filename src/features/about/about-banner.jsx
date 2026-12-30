import Link from "next/link";

import { LiveArea } from "../../components/lux/live-area";
import { Aurora, container } from "../../components/lux/ui";
import { OpenBook } from "../product/product-description";
import { AboutWaves } from "./about-waves";

export function AboutBanner() {
  return (
    <LiveArea className="relative overflow-hidden border-b border-(--wow-line) [background:var(--lux-hero)]">
      <Aurora fade={false} />
      <AboutWaves id="about-banner-wave" className="inset-y-0" />
      <OpenBook
        id="about-book"
        className="lux-float pointer-events-none absolute left-1/2 top-1/2 -mt-[88px] hidden h-[176px] w-[216px] opacity-45 sm:block lg:left-[56%]"
      />

      <div className={`${container} flex flex-col gap-3 py-11 sm:flex-row sm:items-center sm:justify-between lg:py-16`}>
        <div>
          <h1 className="wow-serif lux-rise text-4xl font-semibold leading-tight tracking-[-0.015em] sm:text-5xl">About Us</h1>
          <div className="lux-rise [--d:0.12s]">
            <div aria-hidden="true" className="mt-3 h-[3px] w-16 rounded-full bg-linear-to-r from-[#00bfff] via-blue-600 to-violet-600" />
          </div>
        </div>
        <nav aria-label="Breadcrumb" className="wow-serif lux-rise text-sm italic text-(--wow-ink-2) [--d:0.22s]">
          <Link href="/" className="lux-underline pb-0.5 hover:text-(--wow-ink)">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page" className="text-(--wow-brand)">About Us</span>
        </nav>
      </div>
    </LiveArea>
  );
}
