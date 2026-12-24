import Link from "next/link";
import { Mail, Sun } from "lucide-react";

import { Aurora, LuxButton, Wave, container } from "../../components/lux/ui";
import { ChallengeCalendar } from "./challenge-calendar";

export function ChallengeHero() {
  return (
    <section className="relative overflow-hidden [background:var(--lux-hero)]">
      <Aurora fade={false} />

      <div className={`${container} pb-24 pt-8 lg:pb-32 lg:pt-10`}>
        <div className="lux-rise flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-(--wow-line) pb-5 [animation-duration:0.6s]">
          <h1 className="wow-serif text-2xl font-semibold leading-tight sm:text-3xl">10 Day Email Challenge</h1>
          <nav aria-label="Breadcrumb" className="wow-serif text-sm italic text-(--wow-muted)">
            <Link href="/" className="lux-underline pb-0.5 hover:text-(--wow-ink)">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-(--wow-brand)">10 Day Email Challenge</span>
          </nav>
        </div>

        <div className="mt-10 grid items-center gap-12 lg:mt-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* ---------- TEXT ---------- */}
          <div className="text-center lg:text-left">
            <div className="lux-rise [--d:0.05s]">
              <span aria-hidden="true" className="lux-icon lux-bob relative mx-auto h-14 w-14 rounded-2xl lg:mx-0">
                <Mail className="h-6 w-6" strokeWidth={1.8} />
                <span className="lux-challenge-gold absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full">
                  <Sun className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
              </span>
            </div>
            <h2 className="wow-serif lux-rise mt-6 text-[38px] font-semibold leading-[1.06] tracking-[-0.02em] [--d:0.14s] sm:text-[54px] xl:text-[64px]">
              The 10-Day “Whispers of Wisdom”{" "}
              <span className="lux-challenge-word">Challenge</span>
            </h2>
            <p className="lux-rise mx-auto mt-5 max-w-[520px] text-[17px] leading-relaxed text-(--wow-ink-2) [--d:0.23s] sm:text-lg lg:mx-0">
              Unlock daily insights to transform your mindset, habits, and
              life—one email at a time.
            </p>
            <div className="lux-rise mt-8 [--d:0.32s]">
              <LuxButton href="#challenge-form" arrow className="lux-btn-shimmer min-h-14 w-full px-7 sm:w-auto sm:px-9">
                Yes! Send Me The 10-Day Challenge
              </LuxButton>
            </div>
          </div>

          {/* ---------- VISUAL: 10 days + book ---------- */}
          <ChallengeCalendar />
        </div>
      </div>

      <Wave />
    </section>
  );
}
