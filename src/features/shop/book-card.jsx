"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Heart, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

import { Dots } from "../../components/lux/dots";
import { SpotlightCard } from "../../components/lux/spotlight-card";
import { useTilt } from "../../components/lux/tilt-card";
import { Orbit } from "../home/book-stage";

const particles = [
  [12, 70, 4, 9],
  [24, 22, 3, 12],
  [78, 16, 4, 11],
  [88, 62, 3, 10],
  [62, 88, 4, 13],
];

export function BookCard({ book, index, list, wishlisted, onWishlist }) {
  const tilt = useTilt(list ? 1.5 : 4);
  const href = `/product/${book.slug}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="min-w-0"
    >
      <motion.div {...tilt} className="h-full">
        <SpotlightCard tone="blue" className={`lux-shop-card group flex h-full flex-col ${list ? "sm:flex-row" : ""}`}>
          <Link
            href={href}
            className={`lux-shop-stage relative block overflow-hidden ${
              list
                ? "aspect-[1/0.96] rounded-t-[28px] sm:aspect-auto sm:min-h-[340px] sm:w-[42%] sm:max-w-[380px] sm:flex-none sm:rounded-l-[28px] sm:rounded-tr-none"
                : "aspect-[1/0.96] rounded-t-[28px]"
            }`}
          >
            <span aria-hidden="true" className="lux-spot absolute inset-[4%]" />
            <Dots items={particles} />
            <span aria-hidden="true" className="lux-shop-gold absolute left-1/2 top-[2%] block w-[74%] max-w-[300px] -translate-x-1/2">
              <span className="block aspect-square">
                <Orbit />
              </span>
            </span>
            <span aria-hidden="true" className="lux-shop-platform">
              <i />
              <i />
              <i />
            </span>
            <span aria-hidden="true" className="lux-shadow absolute bottom-[15%] left-[30%] right-[30%] h-[7%]" />
            <span className="lux-shop-float absolute inset-x-[16%] bottom-[18%] top-[7%] block">
              <span className="lux-shop-book relative block h-full">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  quality={100}
                  sizes="(max-width: 640px) 70vw, 300px"
                  className="object-contain drop-shadow-[0_18px_18px_rgba(8,15,36,0.35)]"
                />
              </span>
            </span>
          </Link>

          <div className={`relative flex min-w-0 flex-1 flex-col p-6 ${list ? "justify-center sm:px-9" : ""}`}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="wow-serif lux-gold text-[28px] font-semibold leading-tight">£{book.price.toFixed(2)}</p>
              <WishlistButton active={wishlisted} onClick={onWishlist} />
            </div>

            <Link href={href} className="w-fit rounded-lg">
              <h2 className="wow-serif text-[23px] font-semibold leading-snug transition-colors duration-300 group-hover:text-(--wow-brand)">
                {book.title}
              </h2>
            </Link>
            <p className="mt-2 text-xs font-semibold tracking-[0.16em] text-(--wow-muted)">BY {book.author}</p>

            <div className={list ? "mt-6" : "mt-auto pt-6"}>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`lux-btn lux-btn-solid lux-btn-trio lux-btn-shimmer lux-shop-buy inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full px-7 text-[15px] font-semibold ${list ? "sm:max-w-[320px]" : ""}`}
              >
                <ShoppingBag aria-hidden="true" className="lux-shop-bag h-[18px] w-[18px]" strokeWidth={1.9} />
                Purchase
                <ExternalLink aria-hidden="true" className="lux-shop-out h-4 w-4" />
              </a>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </motion.div>
  );
}

function WishlistButton({ active, onClick }) {
  const label = active ? "Remove from wishlist" : "Add to wishlist";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`lux-shop-heart relative grid h-11 w-11 flex-none place-items-center rounded-full ${active ? "text-rose-500" : "text-(--wow-muted) hover:text-rose-500"}`}
    >
      {active && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.8, opacity: 0.7 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0 rounded-full border-2 border-rose-500"
        />
      )}
      <motion.span
        key={String(active)}
        initial={active ? { scale: 0.4 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 12 }}
      >
        <Heart aria-hidden="true" className="h-[19px] w-[19px]" fill={active ? "currentColor" : "none"} />
      </motion.span>
    </button>
  );
}
