"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2, Mail, PencilLine, Star, UserRound } from "lucide-react";
import { motion } from "motion/react";

import { Backdrop } from "../home/latest-reviews";

const ease = [0.22, 1, 0.36, 1];
const group = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
/* The button only moves, it never fades: it must be visible even if the scroll trigger has not run. */
const riseVisible = {
  hidden: { y: 16 },
  show: { y: 0, transition: { duration: 0.6, ease } },
};

const field = "lux-form-input relative block w-full rounded-2xl text-[16px] text-(--wow-ink) outline-none placeholder:text-(--wow-muted)";
const fieldIcon = "pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-(--wow-brand)";
const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-(--wow-ink-2)";

export function ReviewForm({ productSlug }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess("");
    setSubmitError("");

    if (rating < 1) return setSubmitError("Please select a rating.");
    if (!name.trim()) return setSubmitError("Please enter your name.");
    if (!email.trim()) return setSubmitError("Please enter your email.");
    if (!reviewText.trim()) return setSubmitError("Please write your review.");

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productSlug, name: name.trim(), email: email.trim(), rating, review: reviewText.trim() }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Failed to submit review.");

      setName("");
      setEmail("");
      setReviewText("");
      setRating(0);
      setHoverRating(0);
      setSuccess("Thank you! Your review has been submitted and is waiting for approval.");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Something went wrong while submitting your review.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    /* No overflow or height limits on the section, card or form. Backdrop clips itself. */
    <section className="relative">
      <Backdrop />

      <div className="relative mx-auto w-full max-w-4xl px-4 py-14 sm:px-8 lg:py-20">
        <motion.div
          variants={group}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="lux-form relative h-auto rounded-[28px] p-5 sm:p-8 lg:p-10"
        >
          <span aria-hidden="true" className="lux-border" />

          <motion.div variants={rise} className="relative text-center">
            <span aria-hidden="true" className="lux-icon mx-auto h-12 w-12 rounded-2xl">
              <PencilLine className="h-5 w-5" />
            </span>
            <h2 className="wow-serif mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.015em] sm:text-[42px]">
              Add a <span className="lux-review-word">review</span>
            </h2>
            <motion.div
              aria-hidden="true"
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.2, ease } } }}
              className="mx-auto mt-2 h-[3px] w-24 rounded-full bg-linear-to-r from-cyan-500 via-blue-500 to-violet-500"
            />
          </motion.div>

          <form onSubmit={handleSubmit} noValidate className="relative mt-6">
            <motion.div variants={rise} role="group" aria-labelledby="rating-label">
              <p id="rating-label" className={label}>Your Rating *</p>
              <div className="-ml-2 flex w-fit" onMouseLeave={() => setHoverRating(0)}>
                {[1, 2, 3, 4, 5].map((value) => (
                  <RatingStar
                    key={value}
                    value={value}
                    filled={value <= (hoverRating || rating)}
                    selected={value === rating}
                    onHover={() => setHoverRating(value)}
                    onSelect={() => setRating(value)}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div variants={rise} className="mt-3">
              <label htmlFor="review" className={label}>Your Review *</label>
              <div className="lux-field">
                <textarea id="review" required rows={4} value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Write your review..." className={`${field} min-h-[130px] resize-y px-4 py-3.5 leading-relaxed`} />
              </div>
            </motion.div>

            <motion.div variants={rise} className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>Name *</label>
                <div className="lux-field">
                  <input id="name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={`${field} h-12 pl-11 pr-4`} />
                  <UserRound aria-hidden="true" className={fieldIcon} />
                </div>
              </div>
              <div>
                <label htmlFor="email" className={label}>Email *</label>
                <div className="lux-field">
                  <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className={`${field} h-12 pl-11 pr-4`} />
                  <Mail aria-hidden="true" className={fieldIcon} />
                </div>
              </div>
            </motion.div>

            <motion.div variants={rise} className="mt-4">
              <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-6 text-(--wow-ink-2)">
                <span className="relative mt-0.5 h-5 w-5 flex-none">
                  <input type="checkbox" className="lux-check peer absolute inset-0 h-5 w-5 cursor-pointer appearance-none rounded-md border-[1.5px] border-(--wow-muted) bg-(--wow-card)" />
                  <Check aria-hidden="true" strokeWidth={3} className="pointer-events-none absolute inset-[3px] h-3.5 w-3.5 -rotate-45 scale-0 text-white transition-transform duration-300 peer-checked:rotate-0 peer-checked:scale-100" />
                </span>
                <span className="min-w-0">Save my name, email, and website in this browser for the next time I comment.</span>
              </label>
            </motion.div>

            {success && (
              <div role="status" className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                {success}
              </div>
            )}
            {submitError && (
              <div role="alert" className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                {submitError}
              </div>
            )}

            <motion.div variants={riseVisible} className="mt-6 flex justify-center pb-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="lux-btn lux-btn-solid lux-btn-shimmer lux-form-submit group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full px-12 text-[16px] font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[220px]"
              >
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting ? "Submitting..." : "Submit"}
                {!isSubmitting && <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1.5" />}
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function RatingStar({ value, filled, selected, onHover, onSelect }) {
  return (
    <motion.button
      type="button"
      onMouseEnter={onHover}
      onClick={onSelect}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.88 }}
      transition={{ duration: 0.2 }}
      aria-label={`Rate ${value} stars`}
      aria-pressed={selected}
      className="lux-form-star grid h-11 w-11 place-items-center rounded-full"
    >
      {/* each star pops as it fills, slightly after the one before it */}
      <motion.span initial={false} animate={{ scale: filled ? [0.7, 1.15, 1] : 1 }} transition={{ duration: 0.35, delay: filled ? value * 0.03 : 0 }}>
        <Star size={28} strokeWidth={1.5} className={`transition-colors duration-200 ${filled ? "lux-star" : "text-(--wow-muted)"}`} />
      </motion.span>
    </motion.button>
  );
}
