"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, Loader2, Mail, User } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { LiveArea } from "../../components/lux/live-area";
import { Reveal } from "../../components/lux/reveal";
import { Aurora, container } from "../../components/lux/ui";
import { WHATSAPP_URL } from "../home/data";

const field =
  "lux-form-input relative h-13 w-full rounded-2xl pl-12 pr-4 text-[16px] text-(--wow-ink) outline-none placeholder:text-(--wow-muted)";
const fieldIcon = "pointer-events-none absolute left-4 top-1/2 z-10 h-[18px] w-[18px] -translate-y-1/2 text-(--wow-brand)";

/* Same text, checks and API call as the home page section (source: COMMUNITY). */
export function AboutCommunity() {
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

  return (
    <LiveArea className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} py-10 lg:py-14`}>
        <Reveal>
          <div className="lux-form relative grid grid-cols-1 items-center gap-9 rounded-[32px] p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:p-14">
            <span aria-hidden="true" className="lux-border" />

            <div className="relative">
              <h2 className="wow-serif text-4xl font-semibold leading-[1.08] tracking-[-0.015em] sm:text-5xl">Join the community</h2>
              <p className="mt-3 text-(--wow-ink-2)">Newsletter to get in touch</p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 grid gap-3.5">
                <div className="lux-field">
                  <label htmlFor="community-name" className="sr-only">Enter your name</label>
                  <User aria-hidden="true" className={fieldIcon} />
                  <input id="community-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className={field} />
                </div>
                <div className="lux-field">
                  <label htmlFor="community-email" className="sr-only">Enter your email</label>
                  <Mail aria-hidden="true" className={fieldIcon} />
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
                className="lux-btn mt-3.5 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#15803d] px-6 py-3 text-center text-[13px] font-semibold uppercase tracking-[0.08em] text-white"
              >
                Click here to join the WhatsApp community
                <FaWhatsapp className="h-5 w-5 flex-none" />
              </a>
            </div>

            <div className="lux-shop-float relative">
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl shadow-blue-950/30">
                <Image
                  src="/books2.png"
                  alt=""
                  width={1509}
                  height={1042}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span aria-hidden="true" className="lux-border" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </LiveArea>
  );
}
