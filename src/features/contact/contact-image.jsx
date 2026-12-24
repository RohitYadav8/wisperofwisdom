"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { useTilt } from "../../components/lux/tilt-card";

const imageClass = "object-cover object-[68%_center] transition-transform duration-700 group-hover:scale-105";

/* Hero photo: slides in, floats gently and tilts with the mouse. */
export function ContactImage() {
  const tilt = useTilt(5);

  return (
    <div className="lux-rise relative [--d:0.2s]">
      <div aria-hidden="true" className="lux-spot absolute -inset-10 opacity-80" />
      <div className="lux-float">
        <motion.div {...tilt} className="lux-card group relative aspect-[16/11] rounded-[32px] p-2.5">
          <div className="relative h-full overflow-hidden rounded-[24px]">
            <Image src="/light-slide-2.png" alt="" fill preload sizes="(min-width: 1024px) 600px, 100vw" className={`${imageClass} dark:hidden`} />
            <Image src="/dark-slide-2.png" alt="" fill preload sizes="(min-width: 1024px) 600px, 100vw" className={`${imageClass} hidden dark:block`} />
          </div>
          <span aria-hidden="true" className="lux-border" />
        </motion.div>
      </div>
    </div>
  );
}
