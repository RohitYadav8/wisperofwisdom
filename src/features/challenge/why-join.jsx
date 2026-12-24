"use client";

import { motion } from "motion/react";

import { Reveal, RevealGroup, RevealItem } from "../../components/lux/reveal";
import { SpotlightCard } from "../../components/lux/spotlight-card";
import { useTilt } from "../../components/lux/tilt-card";
import { Aurora, GradientHeading, container } from "../../components/lux/ui";
import { OpenBook } from "../product/product-description";
import { challengeBenefits } from "./data";

const tones = ["blue", "cyan", "blue", "violet", "cyan"];

export function WhyJoin() {
  return (
    <section className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} py-16 lg:py-24`}>
        <Reveal duration={0.65} className="mx-auto mb-10 max-w-[760px] text-center lg:mb-14">
          <GradientHeading>Why Join This Challenge?</GradientHeading>
          <p className="mt-4 text-[17px] leading-relaxed text-(--wow-ink-2)">
            Each day, you&apos;ll receive a powerful “Whisper of Wisdom” to shift
            your perspective, fuel your growth, and simplify your success journey.
          </p>
        </Reveal>

        {/* bento: first card is large, the other four fill two rows beside it */}
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:grid-rows-2 lg:gap-5">
          {challengeBenefits.map((benefit, i) => (
            <RevealItem key={benefit.title} className={i === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
              <BenefitCard benefit={benefit} tone={tones[i]} featured={i === 0} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function BenefitCard({ benefit, tone, featured }) {
  const tilt = useTilt(featured ? 2 : 4);
  const Icon = benefit.icon;

  return (
    <motion.div {...tilt} className="h-full">
      <SpotlightCard
        tone={tone}
        className={`flex h-full flex-col !rounded-3xl p-6 lg:p-8 ${featured ? "lux-challenge-featured justify-between lg:min-h-[480px]" : ""}`}
      >
        {featured && (
          <OpenBook className="lux-float pointer-events-none absolute right-5 top-6 h-auto w-[130px] sm:right-10 sm:w-[190px] lg:right-1/2 lg:top-[104px] lg:w-[240px] lg:[margin-right:-120px]" />
        )}
        <span
          aria-hidden="true"
          className={`lux-bob relative grid place-items-center rounded-2xl ${featured ? "lux-challenge-gold h-14 w-14" : "lux-icon h-12 w-12"}`}
        >
          <Icon className={featured ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.8} />
        </span>
        <div className={`relative ${featured ? "mt-16 lg:mt-10" : "mt-7"}`}>
          <h3 className={`wow-serif font-semibold leading-tight ${featured ? "text-4xl lg:text-5xl" : "text-[25px]"}`}>{benefit.title}</h3>
          <p className={`mt-2 leading-relaxed ${featured ? "text-[17px]" : "text-[15.5px] text-(--wow-ink-2)"}`}>{benefit.description}</p>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
