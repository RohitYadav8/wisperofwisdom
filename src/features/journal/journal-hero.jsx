import Image from "next/image";
import Link from "next/link";
import { BookOpen, Sparkles } from "lucide-react";

import { Reveal } from "../../components/lux/reveal";
import { Aurora, LuxButton, Wave, container } from "../../components/lux/ui";
import { Orbit } from "../home/book-stage";

export function JournalHero() {
  return (
    <section className="relative overflow-hidden [background:var(--lux-hero)]">
      <Aurora fade={false} />

      <div className={`${container} pb-24 pt-8 lg:pb-32 lg:pt-10`}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-(--wow-line) pb-5">
          <h1 className="wow-serif text-2xl font-semibold leading-tight sm:text-3xl">Journal</h1>
          <nav aria-label="Breadcrumb" className="wow-serif text-sm italic text-(--wow-muted)">
            <Link href="/" className="lux-underline pb-0.5 hover:text-(--wow-ink)">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-(--wow-brand)">Journal</span>
          </nav>
        </div>

        <div className="mt-10 grid items-center gap-12 lg:mt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <div className="lux-rise">
              <span aria-hidden="true" className="lux-icon lux-bob mx-auto h-13 w-13 rounded-2xl lg:mx-0">
                <Sparkles className="h-6 w-6" />
              </span>
            </div>
            <h2 className="wow-serif lux-text lux-rise mt-6 text-[38px] font-semibold leading-[1.06] tracking-[-0.02em] [--d:0.08s] sm:text-[52px] xl:text-[64px]">
              Unlock Your Free Whispers of Wisdom Journal
            </h2>
            <p className="lux-rise mx-auto mt-5 max-w-[540px] text-[17px] leading-relaxed text-(--wow-ink-2) [--d:0.16s] lg:mx-0">
              Imagine waking up each day with clarity, confidence, and a simple
              plan for success. This free journal is your first step.
            </p>
            <div className="lux-rise mt-8 [--d:0.24s]">
              <LuxButton href="#journal-form" arrow className="lux-btn-shimmer min-h-14 px-8">
                <BookOpen aria-hidden="true" className="h-[18px] w-[18px] flex-none" />
                Yes, I Want My Free Journal
              </LuxButton>
            </div>
          </div>

          <BookShowcase />
        </div>

        <Reveal duration={0.65} className="mt-14 text-center lg:mt-16">
          <p className="wow-serif text-[21px] italic leading-snug text-(--wow-brand) sm:text-[26px]">
            “Clarity creates focus. Focus creates results.”
          </p>
        </Reveal>
      </div>

      <Wave />
    </section>
  );
}

function BookShowcase() {
  return (
    <div className="lux-book-in relative mx-auto aspect-square w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[460px]">
      <div aria-hidden="true" className="lux-spot absolute -inset-[6%]" />
      <div aria-hidden="true" className="lux-ring absolute inset-[7%] opacity-60" />

      {/* platform */}
      <div aria-hidden="true" className="absolute inset-x-[17%] bottom-[1%] h-[17%]">
        <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-[50%] opacity-90 [background:var(--lux-btn)]" />
        <div className="absolute inset-x-0 bottom-[22%] h-[78%] rounded-[50%] border border-white/60 bg-[linear-gradient(120deg,#ffffff,#dbe8ff_55%,#c9c4fb)] dark:border-white/20 dark:bg-[linear-gradient(120deg,#24315f,#141c3d_55%,#3a2374)]" />
        <div className="lux-shadow absolute inset-x-[14%] bottom-[40%] h-[46%]" />
      </div>

      <Orbit />
      <div className="lux-float absolute inset-x-[12%] bottom-[10%] top-[3%]">
        <Image src="/books.png" alt="" fill preload sizes="(min-width: 1024px) 350px, 76vw" className="rotate-6 object-contain" />
      </div>
      <Orbit front />
    </div>
  );
}
