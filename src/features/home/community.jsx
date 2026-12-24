"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { Reveal } from "../../components/lux/reveal";
import { Aurora, GradientHeading, container } from "../../components/lux/ui";
import { WHATSAPP_URL } from "./data";

/* Text matches the live site. Submits to the same API as before (source: COMMUNITY). */
export function Community() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess("");
    setError("");

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/contact-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: cleanEmail, source: "COMMUNITY" }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSuccess("Welcome to the community! You're successfully subscribed.");
      setName("");
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const field =
    "relative h-13 w-full rounded-2xl border border-(--wow-line) bg-(--wow-card) px-4 text-[16px] text-(--wow-ink) outline-none transition placeholder:text-(--wow-muted)";

  return (
    <section className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} py-16 lg:py-28`}>
        <Reveal>
          <div className="lux-card relative grid items-center gap-10 overflow-hidden rounded-[36px] p-7 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:p-[72px]">
            <span aria-hidden="true" className="lux-border" />

            {/* floating shapes */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <span className="lux-float absolute -right-16 -top-20 h-64 w-64 rounded-full border-[1.5px] border-(--wow-brand)/25" />
              <span className="lux-float absolute left-[54%] top-8 h-14 w-14 rounded-2xl opacity-15 [animation-delay:-3s] [background:var(--lux-icon)]" />
              <span className="lux-float absolute -bottom-12 -left-10 h-40 w-40 rounded-full opacity-10 [animation-delay:-1.5s] [background:var(--lux-icon)]" />
            </div>

            <div className="relative">
              <GradientHeading>Join the community</GradientHeading>
              <p className="mt-3 text-(--wow-ink-2)">Newsletter to get in touch</p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-3.5">
                <div className="lux-field">
                  <label htmlFor="community-name" className="sr-only">Enter your name</label>
                  <input id="community-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className={field} />
                </div>
                <div className="lux-field">
                  <label htmlFor="community-email" className="sr-only">Enter your email</label>
                  <input id="community-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className={field} />
                </div>

                {error && (
                  <p role="alert" className="flex items-center gap-2 text-sm text-red-700 dark:text-red-300">
                    <AlertCircle className="h-4 w-4 flex-none" /> {error}
                  </p>
                )}
                {success && (
                  <p role="status" className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 flex-none" /> {success}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="lux-btn lux-btn-solid lux-btn-shimmer mt-1 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold uppercase tracking-[0.12em] disabled:opacity-70"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  Subscribe
                </button>
              </form>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn mt-4 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#15803d] px-6 py-3 text-center text-[13px] font-semibold uppercase tracking-[0.08em] text-white"
              >
                Click here to join the WhatsApp community
                <FaWhatsapp className="h-5 w-5 flex-none" />
              </a>
            </div>

            <div className="group relative overflow-hidden rounded-3xl shadow-2xl shadow-blue-950/25 ring-1 ring-(--wow-line)">
              <Image
                src="/books2.png"
                alt=""
                width={1509}
                height={1042}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
