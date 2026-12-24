"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Building2, Check, Loader2, Mail, MailOpen, MessageCircle, Phone, Send, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];
const backdrop = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.28 } },
};
const panel = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease, delayChildren: 0.12, staggerChildren: 0.04 } },
  exit: { opacity: 0, y: 12, scale: 0.96, transition: { duration: 0.28, ease: "easeIn" } },
};
const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

const fieldClass =
  "lux-form-input relative block w-full rounded-2xl pl-11 pr-4 text-[16px] text-(--wow-ink) outline-none disabled:cursor-not-allowed disabled:opacity-60";

export function EnquiryPopup() {
  const dialogRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  useEffect(() => {
    // Website load hone ke baad popup open hoga
    setIsOpen(true);
  }, []);

  function handleClose() {
    if (isSubmitting) return;

    setIsOpen(false);
    setSubmitError("");
    setSubmitSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitError("");
    setSubmitSuccess("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const mobile = String(formData.get("mobile") ?? "").trim();
    const organisation = String(
      formData.get("organisation") ?? ""
    ).trim();
    const question = String(formData.get("question") ?? "").trim();

    const termsAccepted =
      formData.get("termsAccepted") === "on";

    const receiveUpdates =
      formData.get("receiveUpdates") === "on";

    if (!firstName || !lastName || !email || !mobile) {
      setSubmitError("Please fill in all required fields.");
      return;
    }

    if (!termsAccepted) {
      setSubmitError(
        "Please accept the Terms & Conditions."
      );
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          mobile,
          organisation,
          question,
          termsAccepted,
          receiveUpdates,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitError(
          data.message ||
            data.error ||
            "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      form.reset();

      setSubmitSuccess("Enquiry submitted successfully.");

      // Success message dikhane ke baad popup close
      window.setTimeout(() => {
        setIsOpen(false);
        setSubmitSuccess("");
      }, 1200);
    } catch (error) {
      console.error("Enquiry submission error:", error);

      setSubmitError(
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // ESC press karne par popup close
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        handleClose();
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isSubmitting]);

  /* While open: no page scroll, focus stays inside, and returns to where it was on close. */
  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;
    const { overflow, paddingRight } = document.body.style;
    /* the padding replaces the hidden scrollbar, so the page does not jump sideways */
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    dialogRef.current?.focus({ preventScroll: true });

    function trapFocus(event) {
      const dialog = dialogRef.current;
      if (event.key !== "Tab" || !dialog) return;
      const items = [...dialog.querySelectorAll("button, input, textarea")].filter((el) => !el.disabled);
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !dialog.contains(active) || active === dialog;

      if (!first) {
        event.preventDefault();
      } else if (event.shiftKey && (outside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (outside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", trapFocus);

    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdrop}
          initial="hidden"
          animate="show"
          exit="exit"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-[6px] sm:p-6 dark:bg-[#020617]/70"
        >
          <motion.div
            ref={dialogRef}
            variants={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            tabIndex={-1}
            className="lux-form lux-enquiry relative flex max-h-[90dvh] w-full max-w-[800px] flex-col rounded-[28px] outline-none"
          >
            <Decoration />

            {/* only this layer scrolls, so the border and close button stay in place */}
            <div className="relative min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain rounded-[28px] px-5 pb-6 pt-6 [scrollbar-width:thin] sm:px-10 sm:pb-8 sm:pt-7">
              <motion.div variants={rise} className="text-center">
                <div aria-hidden="true" className="flex items-center justify-center gap-4">
                  <span className="h-[2px] w-14 rounded-full bg-linear-to-r from-transparent to-blue-500 sm:w-24" />
                  <span className="lux-icon lux-bob h-12 w-12 rounded-2xl">
                    <MailOpen className="h-[22px] w-[22px]" />
                  </span>
                  <span className="h-[2px] w-14 rounded-full bg-linear-to-r from-violet-500 to-transparent sm:w-24" />
                </div>
                <h2 id="enquiry-title" className="wow-serif mt-2.5 text-[30px] font-semibold leading-[1.15] tracking-[-0.015em] text-(--wow-ink) sm:text-[38px]">
                  Submit <span className="lux-review-word">Enquiry</span>
                </h2>
              </motion.div>

              <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field id="enquiry-first-name" name="firstName" label="First Name" icon={User} required disabled={isSubmitting} />
                <Field id="enquiry-last-name" name="lastName" label="Last Name" icon={User} required disabled={isSubmitting} />
                <Field id="enquiry-email" name="email" type="email" label="Email" icon={Mail} required disabled={isSubmitting} />
                <Field id="enquiry-mobile" name="mobile" type="tel" label="Mobile / WhatsApp" icon={Phone} required disabled={isSubmitting} />
                <Field id="enquiry-organisation" name="organisation" label="Organisation" icon={Building2} disabled={isSubmitting} className="sm:col-span-2" />
                <Field id="enquiry-question" name="question" label="Any Question?" icon={MessageCircle} multiline disabled={isSubmitting} className="sm:col-span-2" />

                <motion.div variants={rise} className="grid gap-2.5 sm:col-span-2">
                  <Checkbox name="termsAccepted" required disabled={isSubmitting}>
                    I agree to the Terms &amp; Conditions
                  </Checkbox>
                  <Checkbox name="receiveUpdates" disabled={isSubmitting}>
                    I would like to receive updates
                  </Checkbox>
                </motion.div>

                {submitError && (
                  <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                    {submitError}
                  </div>
                )}
                {submitSuccess && (
                  <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 sm:col-span-2 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                    {submitSuccess}
                  </div>
                )}

                <motion.div variants={rise} className="mt-1 flex justify-center sm:col-span-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="lux-btn lux-btn-solid lux-btn-shimmer lux-form-submit group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full px-5 text-[14px] font-semibold uppercase whitespace-nowrap tracking-[0.08em] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-9"
                  >
                    {isSubmitting ? <Loader2 aria-hidden="true" className="h-[18px] w-[18px] animate-spin" /> : <Send aria-hidden="true" className="h-[18px] w-[18px]" />}
                    {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                    {!isSubmitting && <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1.5" />}
                  </button>
                </motion.div>
              </form>
            </div>

            <span aria-hidden="true" className="lux-border" />

            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              aria-label="Close enquiry form"
              className="lux-enquiry-close group absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-(--wow-ink) disabled:cursor-not-allowed disabled:opacity-50 sm:right-5 sm:top-5"
            >
              <X aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ id, label, icon: Icon, required, multiline, type = "text", className = "", ...props }) {
  return (
    <motion.div variants={rise} className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium text-(--wow-ink-2)">
        {label}
        {required && <span className="text-red-600 dark:text-red-400"> *</span>}
      </label>
      <div className="lux-field">
        {multiline ? (
          <textarea id={id} rows={3} className={`${fieldClass} min-h-[92px] resize-none py-3 leading-relaxed`} {...props} />
        ) : (
          <input id={id} type={type} required={required} className={`${fieldClass} h-12`} {...props} />
        )}
        <Icon
          aria-hidden="true"
          className={`pointer-events-none absolute left-4 h-[18px] w-[18px] text-(--wow-brand) ${multiline ? "top-4" : "top-1/2 -translate-y-1/2"}`}
        />
      </div>
    </motion.div>
  );
}

function Checkbox({ children, ...props }) {
  return (
    <label className="flex w-fit cursor-pointer items-start gap-3 text-[14px] leading-6 text-(--wow-ink-2) transition-colors hover:text-(--wow-ink)">
      <span className="relative mt-0.5 h-5 w-5 flex-none">
        <input
          type="checkbox"
          className="lux-check peer absolute inset-0 h-5 w-5 cursor-pointer appearance-none rounded-md border-[1.5px] border-(--wow-muted) bg-(--wow-card) hover:border-(--wow-brand)"
          {...props}
        />
        <Check aria-hidden="true" strokeWidth={3} className="pointer-events-none absolute inset-[3px] h-3.5 w-3.5 -rotate-45 scale-0 text-white transition-transform duration-300 peer-checked:rotate-0 peer-checked:scale-100" />
      </span>
      <span>{children}</span>
    </label>
  );
}

/* Aurora glow and floating waves in two corners. Clipped on its own, never over the form. */
function Decoration() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
      <span className="lux-review-glow -left-[26rem] -top-[24rem] [--glow:var(--lux-a1)]" />
      <span className="lux-review-glow -bottom-[24rem] -right-[26rem] [--glow:var(--lux-a2)] [animation-direction:alternate-reverse]" />
      {["-left-6 -top-6", "-bottom-6 -right-6 rotate-180"].map((position, i) => (
        <div key={position} className={`absolute w-[300px] sm:w-[400px] ${position}`}>
          <svg viewBox="0 0 400 240" className="lux-enquiry-wave h-auto w-full">
            <defs>
              <linearGradient id={`enquiry-wave-${i}`} x1="0" y1="0" x2="1" y2="0.6">
                <stop offset="0" stopColor={i ? "#8b5cf6" : "#06b6d4"} />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g fill={`url(#enquiry-wave-${i})`}>
              <path opacity="0.5" d="M0 0H400C330 20 300 70 220 74S110 120 80 170S30 220 0 232Z" />
              <path opacity="0.6" d="M0 0H300C250 14 220 46 160 52S80 90 56 124S20 156 0 164Z" />
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
}
