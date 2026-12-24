"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronsRight } from "lucide-react";
import { motion } from "motion/react";

import { SpotlightCard } from "../../components/lux/spotlight-card";
import { WAVE, container } from "../../components/lux/ui";
import { PRODUCT_URL, latestReviews } from "./data";
import { Eyebrow } from "./ui";

const ease = [0.22, 1, 0.36, 1];

/* first card comes from the left, second from the right */
const card = {
  hidden: (i) => ({ opacity: 0, x: i % 2 ? 70 : -70, scale: 0.96 }),
  show: (i) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.8, ease, delay: i * 0.12, delayChildren: 0.25 + i * 0.12, staggerChildren: 0.1 },
  }),
};
const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export function LatestReviews() {
  return (
    <section className="relative overflow-hidden">
      <Backdrop />

      <div className={`${container} py-20 lg:py-28`}>
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease }}
          className="mb-12 text-center lg:mb-16"
        >
          <Eyebrow>Book Review</Eyebrow>
          <h2 className="wow-serif mt-3 text-[40px] font-semibold leading-[1.1] tracking-[-0.015em] sm:text-5xl lg:text-6xl">
            Latest <span className="lux-review-word">reviews</span>
          </h2>
          <Divider />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {latestReviews.map((review, i) => (
            <motion.div
              key={review.author}
              custom={i}
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
            >
              <ReviewCard review={review} tone={i % 2 ? "violet" : "cyan"} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review, tone }) {
  return (
    <SpotlightCard
      tone={tone}
      className="flex h-full flex-col items-center gap-6 p-6 sm:flex-row sm:items-stretch sm:p-8 md:flex-col md:items-center lg:flex-row lg:items-stretch lg:gap-8"
    >
      <motion.div variants={rise} className="relative w-[150px] flex-none sm:w-[130px] md:w-[150px] lg:w-[128px] xl:w-[150px]">
        <Image
          src="/books.png"
          alt={review.title}
          width={330}
          height={462}
          sizes="150px"
          className="lux-review-book h-auto w-full"
        />
      </motion.div>

      <div className="relative flex min-w-0 flex-1 flex-col">
        <motion.div variants={rise} className="text-center sm:text-left md:text-center lg:text-left">
          <h3 className="wow-serif text-2xl font-semibold leading-tight xl:text-[26px]">{review.title}</h3>
          <p className="mt-2.5 text-[13px] font-medium tracking-[0.04em] text-(--wow-muted)">By {review.author}</p>
        </motion.div>
        <motion.p variants={rise} className="mt-5 flex-1 text-[15px] leading-[1.8] text-(--wow-ink-2)">
          {review.text}
        </motion.p>
        <motion.div variants={rise} className="mt-7 flex justify-center sm:justify-start md:justify-center lg:justify-start">
          <Link
            href={`${PRODUCT_URL}#reviews`}
            className="lux-btn lux-review-btn group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[13px] font-semibold uppercase tracking-[0.12em]"
          >
            Read The Review
            <ChevronsRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </motion.div>
      </div>
    </SpotlightCard>
  );
}

function Divider() {
  const line = "h-[2px] w-16 rounded-full sm:w-24";
  const grow = {
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true },
    transition: { duration: 0.8, delay: 0.3, ease },
  };
  return (
    <div aria-hidden="true" className="mt-5 flex items-center justify-center gap-3">
      <motion.span {...grow} className={`${line} origin-right bg-linear-to-r from-transparent to-blue-500`} />
      <span className="h-2 w-2 rotate-45 rounded-[2px] bg-linear-to-br from-blue-500 to-violet-500" />
      <motion.span {...grow} className={`${line} origin-left bg-linear-to-r from-violet-500 to-transparent`} />
    </div>
  );
}

/* Gradient, aurora glow and slow waves. Faded at both edges to meet the neighbouring sections. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="lux-review-bg">
      <span className="lux-review-glow left-[-12%] top-[4%] [--glow:var(--lux-a1)]" />
      <span className="lux-review-glow bottom-[2%] right-[-12%] [--glow:var(--lux-a2)] [animation-direction:alternate-reverse]" />
      {["#06b6d4", "#8b5cf6"].map((color, i) => (
        <svg
          key={color}
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className={`lux-review-wave ${i ? "top-[46%] [animation-direction:reverse] [animation-duration:44s]" : "top-[24%]"}`}
        >
          <defs>
            <linearGradient id={`review-wave-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.55" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={WAVE} fill={`url(#review-wave-${i})`} />
        </svg>
      ))}
    </div>
  );
}
