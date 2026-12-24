"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle, Send, UserRound } from "lucide-react";

import { Reveal } from "../../components/lux/reveal";

const iconClass = "pointer-events-none absolute left-4 h-[18px] w-[18px] text-(--wow-brand)";
const inputClass =
  "lux-form-input relative block w-full rounded-2xl pl-12 pr-4 text-[16px] text-(--wow-ink) outline-none placeholder:text-(--wow-muted) disabled:cursor-not-allowed disabled:opacity-60";

/* Submit logic and messages unchanged from the previous contact page. */
export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
    if (success) setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess("");
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("Please complete all fields.");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/contact-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, source: "CONTACT" }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send your message.");
      }

      setSuccess("Thank you! Your message has been sent successfully.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="lux-form relative rounded-[32px] p-6 sm:p-10 lg:sticky lg:top-28">
      <Reveal duration={0.6}>
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="lux-icon lux-bob h-12 w-12 flex-none rounded-2xl sm:h-14 sm:w-14">
            <MessageCircle className="h-6 w-6" strokeWidth={1.7} />
          </span>
          <h2 className="wow-serif text-[32px] font-semibold leading-[1.05] tracking-[-0.015em] sm:text-5xl">
            Send A Message
          </h2>
        </div>
        <div aria-hidden="true" className="mt-5 h-[3px] w-16 rounded-full bg-linear-to-r from-cyan-500 to-violet-500" />
      </Reveal>

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        <Reveal delay={0.1} duration={0.6}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="lux-field">
              <label htmlFor="contact-name" className="sr-only">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                required
                disabled={loading}
                autoComplete="name"
                className={`${inputClass} h-14`}
              />
              <UserRound aria-hidden="true" className={`${iconClass} top-[19px]`} strokeWidth={1.7} />
            </div>
            <div className="lux-field">
              <label htmlFor="contact-email" className="sr-only">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                required
                disabled={loading}
                autoComplete="email"
                className={`${inputClass} h-14`}
              />
              <Mail aria-hidden="true" className={`${iconClass} top-[19px]`} strokeWidth={1.7} />
            </div>
          </div>

          <div className="lux-field mt-4">
            <label htmlFor="contact-message" className="sr-only">Message</label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Message"
              rows={8}
              required
              disabled={loading}
              className={`${inputClass} resize-none py-4 leading-relaxed`}
            />
            <MessageCircle aria-hidden="true" className={`${iconClass} top-[19px]`} strokeWidth={1.7} />
          </div>
        </Reveal>

        {/* never faded in, so it is always visible */}
        <button
          type="submit"
          disabled={loading}
          className="lux-btn lux-btn-solid lux-btn-shimmer lux-form-submit lux-btn-trio group mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full px-8 text-[16px] font-semibold disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Submit
              <Send aria-hidden="true" className="lux-contact-plane h-4 w-4" strokeWidth={1.8} />
            </>
          )}
        </button>

        {success && (
          <p role="status" className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4 flex-none" />
            <span>{success}</span>
          </p>
        )}
        {error && (
          <p role="alert" className="mt-4 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
            <AlertCircle className="h-4 w-4 flex-none" />
            <span>{error}</span>
          </p>
        )}
      </form>

      <span aria-hidden="true" className="lux-border" />
    </div>
  );
}
