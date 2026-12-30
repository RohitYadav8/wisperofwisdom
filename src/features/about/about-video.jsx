"use client";

import { motion } from "motion/react";

export function AboutVideo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-12 max-w-[960px] lg:mt-16"
    >
      <div aria-hidden="true" className="lux-about-glow absolute -inset-x-[8%] -inset-y-[14%]" />
      <div className="lux-about-frame relative rounded-[24px] p-[3px] sm:rounded-[32px]">
        <div className="relative aspect-video overflow-hidden rounded-[21px] bg-black sm:rounded-[29px]">
          <iframe
            src="https://www.youtube.com/embed/VDOcrXhYNbs?start=21"
            title="How to Make a Deal - Santosh on Baljinder Speaks Business"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <span aria-hidden="true" className="lux-border" />
      </div>
    </motion.div>
  );
}
