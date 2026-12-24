"use client";

import { useState } from "react";
import { AlertCircle, Check, CheckCircle2, Download, Loader2, Mail, Phone, UserRound } from "lucide-react";
import { motion } from "motion/react";

import { Aurora } from "../../components/lux/ui";

const ease = [0.22, 1, 0.36, 1];
const group = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const label = "mb-1.5 block text-[14px] font-semibold text-(--wow-ink-2)";
const field = "lux-form-input relative block w-full rounded-2xl text-[16px] text-(--wow-ink) outline-none disabled:opacity-60";

const empty = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  challenge: "",
  goals: "",
  termsAccepted: false,
  marketingConsent: false,
};

/* Labels/text unchanged. Now actually submits to the existing /api/journal-claims route. */
export function JournalForm() {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);
      const response = await fetch("/api/journal-claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Something went wrong. Please try again.");
      setSuccess(data.message || "Journal claim submitted successfully.");
      setForm(empty);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const input = (key, text, Icon, type = "text", autoComplete) => (
    <div>
      <label htmlFor={key} className={label}>{text}</label>
      <div className="lux-field">
        <input
          id={key}
          name={key}
          type={type}
          autoComplete={autoComplete}
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
          disabled={loading}
          className={`${field} h-13 pl-11 pr-4`}
        />
        <Icon aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-(--wow-brand)" />
      </div>
    </div>
  );

  const textarea = (key, text) => (
    <motion.div variants={rise}>
      <label htmlFor={key} className={label}>{text}</label>
      <div className="lux-field">
        <textarea id={key} name={key} rows={4} value={form[key]} onChange={(e) => update(key, e.target.value)} disabled={loading} className={`${field} min-h-[120px] resize-y px-4 py-3.5 leading-relaxed`} />
      </div>
    </motion.div>
  );

  const checkbox = (key, text) => (
    <label className="flex cursor-pointer items-start gap-3 text-[14.5px] leading-6 text-(--wow-ink-2)">
      <span className="relative mt-0.5 h-5 w-5 flex-none">
        <input type="checkbox" checked={form[key]} onChange={(e) => update(key, e.target.checked)} disabled={loading} className="lux-check peer absolute inset-0 h-5 w-5 cursor-pointer appearance-none rounded-md border-[1.5px] border-(--wow-muted) bg-(--wow-card)" />
        <Check aria-hidden="true" strokeWidth={3} className="pointer-events-none absolute inset-[3px] h-3.5 w-3.5 -rotate-45 scale-0 text-white transition-transform duration-300 peer-checked:rotate-0 peer-checked:scale-100" />
      </span>
      <span className="min-w-0">{text}</span>
    </label>
  );

  return (
    <section id="journal-form" className="relative scroll-mt-20">
      <Aurora />

      <div className="relative mx-auto w-full max-w-[980px] px-4 py-14 sm:px-10 lg:py-20">
        <motion.div
          variants={group}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="lux-form relative rounded-[32px] p-5 sm:p-10 lg:p-12"
        >
          <span aria-hidden="true" className="lux-border" />

          <motion.div variants={rise} className="relative text-center">
            <span aria-hidden="true" className="lux-icon mx-auto h-13 w-13 rounded-2xl">
              <Download className="h-6 w-6" />
            </span>
            <h2 className="wow-serif lux-text mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.015em] sm:text-5xl">
              Claim Your Free Journal Now
            </h2>
            <p className="mx-auto mt-3 max-w-[620px] text-[16px] leading-relaxed text-(--wow-ink-2)">
              <b className="font-semibold text-(--wow-ink)">Limited-Time Free Download:</b>{" "}
              Join thousands who are using this journal to create clarity and
              momentum in their lives.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} noValidate className="relative mt-8 grid gap-5">
            <motion.div variants={rise} className="grid gap-5 md:grid-cols-2">
              {input("firstName", "First Name *", UserRound, "text", "given-name")}
              {input("lastName", "Last Name *", UserRound, "text", "family-name")}
            </motion.div>
            <motion.div variants={rise} className="grid gap-5 md:grid-cols-2">
              {input("email", "Email Address *", Mail, "email", "email")}
              {input("phone", "Phone Number", Phone, "tel", "tel")}
            </motion.div>

            {textarea("challenge", "What's your biggest personal/professional challenge? *")}
            {textarea("goals", "What are your key goals for the next 3-6 months? *")}

            <motion.div variants={rise} className="grid gap-3">
              {checkbox("termsAccepted", "I agree to the Standard Terms and Conditions *")}
              {checkbox("marketingConsent", "I consent to receive occasional offers and marketing communications from Whispers of Wisdom and its associated companies and partners.")}
            </motion.div>

            <motion.p variants={rise} className="rounded-2xl border border-(--wow-brand)/25 bg-(--wow-brand)/8 px-5 py-4 text-[14px] leading-relaxed text-(--wow-ink-2)">
              <b className="font-semibold text-(--wow-ink)">GDPR Disclaimer:</b>{" "}
              We respect your privacy. Your data will never be sold to third
              parties. You can unsubscribe at any time.
            </motion.p>

            {error && (
              <p role="alert" className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                <AlertCircle className="h-4 w-4 flex-none" /> {error}
              </p>
            )}
            {success && (
              <p role="status" className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 flex-none" /> {success}
              </p>
            )}

            {/* never faded in, so it is always visible */}
            <div className="mt-1 flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="lux-btn lux-btn-solid lux-btn-shimmer lux-form-submit inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full px-10 text-[16px] font-semibold disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-[18px] w-[18px]" />}
                Download My Free Journal
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
