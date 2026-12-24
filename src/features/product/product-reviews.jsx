"use client";

import { Loader2 } from "lucide-react";
import { motion } from "motion/react";

import { Reveal } from "../../components/lux/reveal";
import { SpotlightCard } from "../../components/lux/spotlight-card";
import { Aurora, GradientHeading, Wave, container } from "../../components/lux/ui";
import { Eyebrow } from "../home/ui";
import { StarRow } from "./star-row";

function formatReviewDate(date) {
  try {
    return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(date));
  } catch {
    return "";
  }
}

export function ProductReviews({ reviews, isLoading, loadError }) {
  const loaded = !isLoading && !loadError;

  return (
    <section id="reviews" className="lux-band relative scroll-mt-10 overflow-hidden">
      <Aurora />
      <Wave top />
      <div className={`${container} py-24 lg:py-36`}>
        <Reveal duration={0.65} className="text-center">
          <Eyebrow>Reviews ({reviews.length})</Eyebrow>
          <GradientHeading className="mx-auto mt-3 max-w-[820px]">
            {reviews.length} {reviews.length === 1 ? "review" : "reviews"} for The Journey of Whispers of Wisdom
          </GradientHeading>
        </Reveal>

        <div className="mt-10 lg:mt-14">
          {isLoading && (
            <div className="lux-card rounded-3xl p-8 text-center">
              <Loader2 className="mx-auto h-7 w-7 animate-spin text-(--wow-brand)" />
              <p className="mt-3 text-sm text-(--wow-muted)">Loading reviews...</p>
            </div>
          )}

          {!isLoading && loadError && (
            <div role="alert" className="rounded-3xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/[0.06] dark:text-red-300">
              {loadError}
            </div>
          )}

          {loaded && reviews.length === 0 && (
            <div className="lux-card rounded-3xl p-8 text-center">
              <div className="flex justify-center">
                <StarRow value={0} size={17} />
              </div>
              <p className="mt-3 text-sm text-(--wow-muted)">No reviews yet. Be the first to share your experience.</p>
            </div>
          )}

          {/* a single review gets one wide card; more reviews use two columns */}
          {loaded && reviews.length > 0 && (
            <div className={`mx-auto grid gap-6 ${reviews.length > 1 ? "md:grid-cols-2" : "max-w-[940px]"}`}>
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 36, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: (i % 2) * 0.1, ease: "easeOut" }}
                >
                  <ReviewCard review={review} tone={i % 2 ? "cyan" : "violet"} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Wave />
    </section>
  );
}

function ReviewCard({ review, tone }) {
  return (
    <SpotlightCard tone={tone} className="h-full p-6 sm:p-9">
      <span aria-hidden="true" className="wow-serif lux-text pointer-events-none absolute right-6 top-3 select-none text-[130px] leading-none opacity-20">
        ”
      </span>
      <div className="relative flex items-center gap-4">
        <span className="lux-icon h-14 w-14 flex-none rounded-full text-lg font-semibold uppercase">{review.name.charAt(0)}</span>
        <div className="min-w-0">
          <StarRow value={review.rating} size={16} />
          <strong className="mt-1.5 block text-[15px] [overflow-wrap:anywhere]">{review.name}</strong>
          <span className="text-[13px] italic text-(--wow-muted)">{formatReviewDate(review.createdAt)}</span>
        </div>
      </div>
      <p className="relative mt-6 whitespace-pre-line text-[15.5px] leading-[1.85] text-(--wow-ink-2) [overflow-wrap:anywhere]">{review.review}</p>
    </SpotlightCard>
  );
}
