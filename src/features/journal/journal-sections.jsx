import { Check, Download, Flag, ListChecks, Mail, NotebookPen, Quote, Send, Star, Target, Zap } from "lucide-react";

import { Reveal, RevealGroup, RevealItem } from "../../components/lux/reveal";
import { SpotlightCard } from "../../components/lux/spotlight-card";
import { Aurora, GradientHeading, LuxButton, Wave, container } from "../../components/lux/ui";
import { Backdrop } from "../home/latest-reviews";
import { journalBenefits, journalInside, readerReviews } from "./data";

/* one icon per row of journalInside, in the same order */
const insideIcons = [NotebookPen, ListChecks, Target, Zap, Flag];

function JumpButton({ children, icon: Icon, variant = "solid", className = "" }) {
  return (
    <LuxButton href="#journal-form" variant={variant} arrow className={className}>
      <Icon aria-hidden="true" className="h-4 w-4 flex-none" />
      {children}
    </LuxButton>
  );
}

function RowIcon({ index }) {
  const Icon = insideIcons[index];
  return (
    <span aria-hidden="true" className="lux-icon h-10 w-10 flex-none rounded-xl">
      <Icon className="h-[18px] w-[18px]" />
    </span>
  );
}

export function MoreThanPages() {
  return (
    <section className="relative">
      <div className={`${container} py-16 lg:py-24`}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal from="left" duration={0.65} className="text-center lg:text-left">
            <GradientHeading>This Journal Is More Than Just Pages</GradientHeading>
            <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.75] text-(--wow-ink-2) lg:mx-0">
              It&apos;s a daily companion that helps you turn whispers of wisdom
              into <b className="font-semibold text-(--wow-ink)">real transformation</b>.
              With guided prompts, reflection space, and simple action steps,
              you&apos;ll finally have the structure to:
            </p>
            <JumpButton icon={Download} className="mt-8">Claim My Free Journal Now</JumpButton>
          </Reveal>

          <RevealGroup className="grid gap-3.5">
            {journalBenefits.map((benefit) => (
              <RevealItem key={benefit}>
                <div className="lux-card group flex items-center gap-4 rounded-2xl px-5 py-4 transition-transform duration-300 hover:translate-x-1.5">
                  <span aria-hidden="true" className="lux-border" />
                  <span aria-hidden="true" className="lux-icon h-10 w-10 flex-none rounded-xl transition-transform duration-300 group-hover:rotate-12">
                    <Star className="h-[18px] w-[18px] fill-current" strokeWidth={0} />
                  </span>
                  <span className="text-[16px] font-medium">{benefit}</span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

export function InsideJournal() {
  const th = "px-7 py-5 text-xs font-semibold uppercase tracking-[0.16em]";
  return (
    <section className="lux-band relative overflow-hidden">
      <Aurora />
      <Wave top />
      <Wave />
      <div className={`${container} py-24 lg:py-36`}>
        <Reveal duration={0.65} className="mb-10 text-center lg:mb-12">
          <GradientHeading>What&apos;s Inside the Journal</GradientHeading>
        </Reveal>

        {/* desktop table */}
        <Reveal duration={0.65} className="hidden md:block">
          <div className="lux-card rounded-[28px]">
            <div className="overflow-hidden rounded-[28px]">
              <table className="w-full text-left text-[15.5px]">
                <thead className="text-white [background:linear-gradient(100deg,#2563eb,#7c3aed)]">
                  <tr>
                    <th className={th}>Feature</th>
                    <th className={th}>Benefit</th>
                    <th className={th}>Emotional Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {journalInside.map((row, i) => (
                    <tr key={row.feature} className="border-t border-(--wow-line) transition-colors duration-300 hover:bg-(--wow-brand)/8">
                      <td className="px-7 py-5">
                        <span className="wow-serif flex items-center gap-4 text-[18px] font-semibold">
                          <RowIcon index={i} />
                          {row.feature}
                        </span>
                      </td>
                      <td className="px-7 py-5 text-(--wow-ink-2)">{row.benefit}</td>
                      <td className="px-7 py-5 text-(--wow-ink-2)">{row.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <span aria-hidden="true" className="lux-border" />
          </div>
        </Reveal>

        {/* mobile cards */}
        <RevealGroup className="grid gap-4 md:hidden">
          {journalInside.map((row, i) => (
            <RevealItem key={row.feature}>
              <div className="lux-card flex gap-4 rounded-2xl p-5">
                <span aria-hidden="true" className="lux-border" />
                <RowIcon index={i} />
                <dl className="min-w-0 text-[15px]">
                  <dt className="sr-only">Feature</dt>
                  <dd className="wow-serif text-[19px] font-semibold leading-10">{row.feature}</dd>
                  <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-(--wow-brand)">Benefit</dt>
                  <dd className="mt-0.5 text-(--wow-ink-2)">{row.benefit}</dd>
                  <dt className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-(--wow-brand)">Emotional Outcome</dt>
                  <dd className="mt-0.5 text-(--wow-ink-2)">{row.outcome}</dd>
                </dl>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 text-center">
          <JumpButton icon={Send}>Yes, I&apos;m Ready to Start My Journey</JumpButton>
        </div>
      </div>
    </section>
  );
}

export function ReadersLove() {
  return (
    <section className="relative overflow-hidden">
      <Backdrop />
      <div className={`${container} py-16 lg:py-24`}>
        <Reveal duration={0.65} className="mb-10 text-center lg:mb-12">
          <GradientHeading>Why Readers Love It</GradientHeading>
        </Reveal>
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {readerReviews.map((review, i) => (
            <RevealItem key={review.author}>
              <SpotlightCard tone={i % 2 ? "violet" : "cyan"} className="h-full p-7 lg:p-8">
                <figure className="relative flex h-full flex-col">
                  <Quote aria-hidden="true" strokeWidth={0} className="h-9 w-9 rotate-180 fill-(--wow-brand) opacity-35" />
                  <blockquote className="wow-serif mt-5 flex-1 text-[19px] italic leading-relaxed">{review.text}</blockquote>
                  <figcaption className="mt-6 border-t border-(--wow-line) pt-4 text-sm font-semibold text-(--wow-ink-2)">– {review.author}</figcaption>
                </figure>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-10 text-center">
          <JumpButton icon={Mail}>Send Me My Free Journal</JumpButton>
        </div>
      </div>
    </section>
  );
}

export function DontMissOut() {
  return (
    <section className="relative">
      <div className={`${container} pb-20 pt-4 lg:pb-28`}>
        <Reveal duration={0.65}>
          <div className="relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_40px_80px_-40px_rgba(79,70,229,0.7)] [background:linear-gradient(120deg,#1e3a8a,#3730a3_50%,#6d28d9)] sm:p-16">
            <div aria-hidden="true" className="lux-ring absolute -right-28 -top-28 h-[360px] w-[360px] opacity-50" />
            <div aria-hidden="true" className="lux-ring absolute -bottom-40 -left-28 h-[360px] w-[360px] opacity-35" />
            <div className="relative">
              <h2 className="wow-serif text-4xl font-semibold leading-[1.08] tracking-[-0.015em] sm:text-5xl">Don&apos;t Miss Out</h2>
              <p className="mx-auto mt-4 max-w-[700px] text-[17px] leading-relaxed text-white/85">
                Stop pushing, procrastinating, and putting up with the same old
                stories. This journal is free for a limited time — grab it now and
                begin transforming the future, not just dreaming about it.
              </p>
              <JumpButton icon={Check} variant="white" className="mt-8 bg-white text-[#1e3a8a] shadow-xl shadow-blue-950/30">
                Get My Free Journal
              </JumpButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
