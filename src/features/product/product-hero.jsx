"use client";

import { useState } from "react";
import Link from "next/link";
import { Barcode, Heart, Tag, UserRound } from "lucide-react";
import { motion } from "motion/react";

import { Aurora, LuxButton, Wave, container } from "../../components/lux/ui";
import { ProductGallery } from "./product-gallery";
import { StarRow } from "./star-row";

const AMAZON_URL = "https://www.amazon.co.uk/dp/B0F5GXGHF8";

const details = [
  { label: "Author:", value: "Santosh Kumar", icon: UserRound, strong: true },
  { label: "SKU:", value: "1399993070", icon: Barcode },
  { label: "Category:", value: "Whispers of Wisdom", icon: Tag },
];

/* staggered CSS entrance, 100ms apart */
const rise = (step) => ({ className: "lux-rise [animation-duration:0.65s]", style: { "--d": `${step * 0.1}s` } });

export function ProductHero({ reviewCount }) {
  return (
    <section className="relative isolate -mt-20 overflow-hidden pt-20 [background:var(--lux-hero)]">
      <Aurora fade={false} />

      <div className={`${container} grid items-center gap-12 pb-28 pt-8 lg:grid-cols-2 lg:gap-16 lg:pb-36 lg:pt-14`}>
        <ProductGallery />

        <div>
          <div {...rise(1)}>
            <p className="wow-serif lux-gold w-fit text-4xl font-semibold">£35.00</p>
          </div>
          <div {...rise(2)}>
            <h1 className="wow-serif lux-text mt-3 text-[40px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[54px]">
              The Journey of Whispers of Wisdom
            </h1>
          </div>

          <div {...rise(3)}>
            <Link href="#reviews" className="lux-btn lux-btn-ghost mt-4 inline-flex min-h-11 items-center gap-3 rounded-full px-5 py-2.5">
              <StarRow value={5} size={16} />
              <span className="text-[13px] italic text-(--wow-ink-2)">
                ({reviewCount} {reviewCount === 1 ? "customer review" : "customer reviews"})
              </span>
            </Link>
          </div>

          <div {...rise(4)}>
            <p className="mt-6 max-w-[560px] text-[16px] leading-[1.85] text-(--wow-ink-2)">
              Embarking on the journey of entrepreneurship can feel both exciting
              and overwhelming. As you face the challenges and opportunities ahead,
              having a trustworthy guide can make all the difference. That&apos;s
              where &quot;Whispers of Wisdom&quot; steps in – a comprehensive
              handbook crafted to empower entrepreneurs to turn their dreams into
              reality and achieve lasting success.
            </p>
          </div>

          <div {...rise(5)}>
            <div className="mt-8 flex items-center gap-3">
              <LuxButton href={AMAZON_URL} arrow className="lux-btn-shimmer flex-1 sm:flex-none sm:px-9">
                Purchase From Amazon
              </LuxButton>
              <WishlistButton />
            </div>
          </div>

          <div {...rise(6)}>
            <dl className="lux-card relative mt-9 grid gap-1 rounded-3xl p-4 text-[14px] sm:p-5">
              <span aria-hidden="true" className="lux-border" />
              {details.map(({ label, value, icon: Icon, strong }) => (
                <div key={label} className="group flex items-center rounded-2xl px-2 py-2">
                  <dt className="flex w-[128px] flex-none items-center gap-3 text-(--wow-muted)">
                    <span className="lux-icon h-9 w-9 flex-none rounded-xl transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {label}
                  </dt>
                  <dd className={`min-w-0 ${strong ? "font-semibold" : ""}`}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <Wave />
    </section>
  );
}

/* Visual only, as before: the site has no wishlist storage, so the heart resets on reload. */
function WishlistButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setLiked((value) => !value)}
      aria-label="Add to wishlist"
      aria-pressed={liked}
      className={`lux-btn lux-btn-ghost grid h-13 w-13 flex-none place-items-center rounded-full ${liked ? "!text-rose-500" : "hover:!text-rose-500"}`}
    >
      <motion.span key={String(liked)} initial={liked ? { scale: 0.4 } : false} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 11 }}>
        <Heart className="h-5 w-5" fill={liked ? "currentColor" : "none"} />
      </motion.span>
    </button>
  );
}
