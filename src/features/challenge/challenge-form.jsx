"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertCircle, ArrowRight, Loader2, Mail, UserRound } from "lucide-react";
import { motion } from "motion/react";

import { TenDayChallengeSuccessModal } from "../../components/ten-day-challenge-success-modal";
import { Backdrop } from "../home/latest-reviews";

const ease = [0.22, 1, 0.36, 1];
const group = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const imageIn = {
  hidden: { opacity: 0, scale: 1.08 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease } },
};

const iconClass = "pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-(--wow-brand)";
const inputClass = "lux-form-input relative block h-14 w-full rounded-2xl pl-12 pr-4 text-[16px] text-(--wow-ink) outline-none";
const labelClass = "mb-2 block text-[14px] font-semibold text-(--wow-ink-2)";

/* Submit logic and messages unchanged from the previous challenge page. */
export function ChallengeForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();

    if (!name || !email) {
      setError("Please enter your name and email address.");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/contact-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, source: "TEN_DAY_CHALLENGE" }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to join the challenge. Please try again.");
      }

      setForm({ name: "", email: "" });
      setShowSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="challenge-form" className="relative scroll-mt-20">
      <Backdrop />

      <div className="relative mx-auto max-w-[1240px] px-4 py-14 sm:px-10 lg:py-20">
        <motion.div
          variants={group}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="lux-form relative grid rounded-[32px] lg:grid-cols-2"
        >
          {/* ---------- LEFT: image + heading ---------- */}
          <div className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-t-[32px] bg-[#0b1120] lg:min-h-[560px] lg:rounded-l-[32px] lg:rounded-tr-none">
            <motion.div variants={imageIn} className="absolute inset-0">
              <Image src="/light-slide-3.png" alt="" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover object-[70%_center] dark:hidden" />
              <Image src="/dark-slide-3.png" alt="" fill sizes="(min-width: 1024px) 620px, 100vw" className="hidden object-cover object-[70%_center] dark:block" />
            </motion.div>
            <div aria-hidden="true" className="lux-spot absolute right-[-10%] top-[-12%] h-[80%] w-[90%] opacity-60 mix-blend-soft-light" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0)_0%,rgba(8,15,36,0.55)_45%,rgba(11,17,48,0.94)_82%)]" />

            <motion.div variants={rise} className="relative p-7 pt-40 text-[#f8fafc] sm:p-10">
              <h2 className="wow-serif text-4xl font-semibold leading-[1.05] sm:text-5xl">
                Ready to Begin?
              </h2>
              <div aria-hidden="true" className="mt-4 h-[3px] w-16 rounded-full bg-linear-to-r from-[#e5c376] to-violet-400" />
              <p className="mt-5 max-w-[440px] text-[16.5px] leading-relaxed text-[#f8fafc]/90">
                Sign up now to receive your first “Whisper of Wisdom” within
                minutes. It&apos;s free, powerful, and could shift your whole
                perspective.
              </p>
            </motion.div>
          </div>

          {/* ---------- RIGHT: form ---------- */}
          <form onSubmit={handleSubmit} noValidate className="relative flex flex-col justify-center gap-5 p-6 py-9 sm:p-10 lg:p-14">
            <motion.div variants={rise}>
              <label htmlFor="challenge-name" className={labelClass}>Your name</label>
              <div className="lux-field">
                <input
                  id="challenge-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((c) => ({ ...c, name: e.target.value }));
                    setError("");
                  }}
                  className={inputClass}
                />
                <UserRound aria-hidden="true" className={iconClass} strokeWidth={1.7} />
              </div>
            </motion.div>

            <motion.div variants={rise}>
              <label htmlFor="challenge-email" className={labelClass}>Your email</label>
              <div className="lux-field">
                <input
                  id="challenge-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((c) => ({ ...c, email: e.target.value }));
                    setError("");
                  }}
                  className={inputClass}
                />
                <Mail aria-hidden="true" className={iconClass} strokeWidth={1.7} />
              </div>
            </motion.div>

            {/* never faded in, so it is always visible */}
            <button
              type="submit"
              disabled={loading}
              className="lux-btn lux-btn-solid lux-btn-shimmer lux-form-submit group mt-1 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full px-5 text-[16px] font-semibold disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Joining...
                </>
              ) : (
                <>
                  Start The 10-Day Challenge
                  <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1.5" />
                </>
              )}
            </button>

            {error && (
              <div role="alert" className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
                <span>{error}</span>
              </div>
            )}

            <motion.p variants={rise} className="text-[13.5px] text-(--wow-muted)">
              *No spam. Just inspiration &amp; practical tools for your growth.
            </motion.p>
          </form>

          <span aria-hidden="true" className="lux-border" />
        </motion.div>
      </div>

      <TenDayChallengeSuccessModal open={showSuccess} onClose={() => setShowSuccess(false)} />
    </section>
  );
}
