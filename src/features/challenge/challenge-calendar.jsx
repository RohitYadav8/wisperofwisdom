"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

import { Orbit } from "../home/book-stage";

const spring = { stiffness: 80, damping: 18 };
const days = Array.from({ length: 10 }, (_, i) => i + 1);

/* Illustration only. The highlight sweeps through all ten days in a loop, so it never reads as the visitor's progress. */
export function ChallengeCalendar() {
  const reduceMotion = useReducedMotion();
  /* parallax: motion values only, no re-render while the mouse moves */
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), spring);
  const bookX = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), spring);
  const bookY = useSpring(useTransform(y, [-0.5, 0.5], [-8, 8]), spring);

  function handleMove(event) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width - 0.5);
    y.set((event.clientY - box.top) / box.height - 0.5);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className="lux-book-in relative mx-auto aspect-square w-full max-w-[520px] [animation-duration:0.7s]"
    >
      <div aria-hidden="true" className="lux-spot absolute -inset-[4%]" />
      <div aria-hidden="true" className="lux-ring absolute inset-[3%] opacity-60" />
      <Orbit />

      {/* platform */}
      <div aria-hidden="true" className="absolute inset-x-[12%] bottom-0 h-[17%]">
        <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-[50%] opacity-90 [background:var(--lux-btn)]" />
        <div className="absolute inset-x-0 bottom-[22%] h-[78%] rounded-[50%] border border-white/60 bg-[linear-gradient(120deg,#ffffff,#dbe8ff_55%,#c9c4fb)] dark:border-white/20 dark:bg-[linear-gradient(120deg,#24315f,#141c3d_55%,#3a2374)]" />
      </div>

      <motion.div style={{ rotateX, rotateY, transformPerspective: 1100 }} className="absolute inset-x-[5%] top-[4%]">
        <div className="lux-form lux-challenge-calendar relative rounded-[28px] p-5 sm:p-7">
          <span aria-hidden="true" className="lux-border" />
          <div className="mb-4 flex items-center gap-3 sm:mb-6">
            <span className="lux-icon h-9 w-9 rounded-xl sm:h-11 sm:w-11 sm:rounded-2xl">
              <Mail className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={1.8} />
            </span>
            <span className="h-2 w-28 rounded-full bg-(--wow-ink)/12" />
          </div>

          <div className="grid grid-cols-5 gap-2 sm:gap-3" aria-hidden="true">
            {days.map((day) => (
              <span
                key={day}
                data-day={day}
                style={{ "--i": day - 1 }}
                className="lux-challenge-day wow-serif grid aspect-square place-items-center rounded-xl text-lg font-semibold sm:rounded-2xl sm:text-xl"
              >
                {day}
              </span>
            ))}
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-(--wow-ink)/12 sm:mt-6">
            <div className="lux-challenge-bar h-full w-full rounded-full" />
          </div>
        </div>
      </motion.div>

      <motion.div style={{ x: bookX, y: bookY }} className="absolute bottom-[4%] right-[16%] w-[27%] sm:w-[30%]">
        <div aria-hidden="true" className="lux-shadow absolute inset-x-[-6%] bottom-[-5%] h-[14%]" />
        <Image
          src="/books.png"
          alt="Whispers of Wisdom book"
          width={330}
          height={462}
          preload
          sizes="160px"
          className="lux-float relative h-auto w-full"
        />
      </motion.div>
    </div>
  );
}
