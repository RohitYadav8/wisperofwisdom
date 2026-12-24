"use client";

import { motion } from "motion/react";

import { Reveal } from "../../components/lux/reveal";
import { Aurora, Wave, container } from "../../components/lux/ui";
import { steps } from "./data";

const ease = [0.22, 1, 0.36, 1];
const timeline = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const line = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.1, ease: "easeOut" } },
};
const segment = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.5, ease: "easeOut" } },
};
const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export function HowItWorks() {
  return (
    <section className="lux-band relative overflow-hidden">
      <Aurora />
      <Wave top />
      <Wave />
      <div className={`${container} py-24 lg:py-36`}>
        <Reveal duration={0.65} className="mx-auto mb-12 max-w-[700px] text-center lg:mb-16">
          <h2 className="wow-serif text-4xl font-semibold leading-[1.08] tracking-[-0.015em] sm:text-5xl">
            How It <span className="lux-review-word">Works</span>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-(--wow-ink-2)">
            Over 10 days, you&apos;ll receive one powerful email per day to
            inspire action and personal transformation.
          </p>
        </Reveal>

        {/* horizontal on desktop, vertical below */}
        <motion.div variants={timeline} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="relative">
          <motion.div aria-hidden="true" variants={line} className="lux-challenge-line absolute left-[12.5%] right-[12.5%] top-[38px] hidden h-1 lg:block" />

          <div className="relative mx-auto grid max-w-[520px] gap-10 lg:max-w-none lg:grid-cols-4 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.title} variants={timeline} className="relative">
                  {i < steps.length - 1 && (
                    <motion.div aria-hidden="true" variants={segment} className="lux-challenge-line-y absolute -bottom-10 left-[30px] top-16 w-1 lg:hidden" />
                  )}
                  <motion.div variants={rise} className="group flex gap-5 lg:flex-col lg:items-center lg:text-center">
                    <span aria-hidden="true" className="lux-challenge-step relative h-16 w-16 flex-none rounded-full transition-transform duration-300 group-hover:scale-105 lg:h-20 lg:w-20">
                      <span className="lux-icon h-full w-full rounded-full">
                        <Icon className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={1.8} />
                      </span>
                    </span>
                    <span className="wow-serif lux-challenge-gold absolute left-11 -top-1 grid h-7 w-7 place-items-center rounded-full text-[13px] font-semibold lg:left-1/2 lg:ml-5">
                      {i + 1}
                    </span>
                    <div className="lg:mt-6">
                      <h3 className="wow-serif text-2xl font-semibold leading-tight">{step.title}</h3>
                      <p className="mt-2 text-[15.5px] leading-relaxed text-(--wow-ink-2) lg:mx-auto lg:max-w-[250px]">{step.description}</p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
