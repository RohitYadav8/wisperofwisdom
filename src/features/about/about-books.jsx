"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { useTilt } from "../../components/lux/tilt-card";

const cover = "h-auto w-full drop-shadow-[0_24px_24px_rgba(8,15,50,0.4)]";

/* Front and back covers floating over a glowing round platform. */
export function AboutBooks() {
  const tilt = useTilt(9);

  return (
    <div className="relative mx-auto aspect-[1/0.92] w-full max-w-[500px] select-none">
      <div aria-hidden="true" className="lux-spot absolute -inset-[6%]" />
      <div aria-hidden="true" className="lux-about-platform">
        <i />
        <i />
        <i />
        <b />
        <b />
      </div>

      <motion.div {...tilt} className="absolute inset-x-[5%] top-[9%] bottom-[7%]">
        <div className="lux-float absolute left-[2%] top-[4%] w-[51%] -rotate-3">
          <Image src="/book-2.png" alt="Whispers of Wisdom" width={1024} height={1536} sizes="(min-width: 640px) 240px, 45vw" draggable={false} className={cover} />
        </div>
        <div className="lux-float absolute right-[2%] top-[7%] w-[48%] rotate-3 [animation-delay:-2.4s]">
          <Image src="/book-3.png" alt="Whispers of Wisdom" width={1024} height={1536} sizes="(min-width: 640px) 230px, 43vw" draggable={false} className={cover} />
        </div>
      </motion.div>
    </div>
  );
}
