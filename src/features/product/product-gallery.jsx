"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

import { Orbit } from "../home/book-stage";

const bookImages = [
  { id: 1, src: "/books.png", alt: "Whispers of Wisdom book" },
  { id: 2, src: "/book-2.png", alt: "Whispers of Wisdom front cover" },
  { id: 3, src: "/book-3.png", alt: "Whispers of Wisdom back cover" },
  { id: 4, src: "/books-4.png", alt: "Whispers of Wisdom inside pages", wide: true },
];

const spring = { stiffness: 80, damping: 18 };
const arrow = "lux-btn lux-btn-ghost grid h-12 w-12 place-items-center rounded-full";

export function ProductGallery() {
  const [current, setCurrent] = useState(0);
  const reduceMotion = useReducedMotion();
  const image = bookImages[current];
  const go = (dir) => setCurrent((c) => (c + dir + bookImages.length) % bookImages.length);

  /* parallax: motion values only, no re-render while the mouse moves */
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), spring);

  function handleMove(event) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width - 0.5);
    y.set((event.clientY - box.top) / box.height - 0.5);
  }

  return (
    <div className="mx-auto w-full max-w-[500px]">
      <div
        onPointerMove={handleMove}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        className="lux-book-in relative aspect-square [animation-duration:0.7s]"
      >
        <div aria-hidden="true" className="lux-spot absolute -inset-[6%]" />
        <div aria-hidden="true" className="lux-ring absolute inset-[7%] opacity-60" />

        {/* platform */}
        <div aria-hidden="true" className="absolute inset-x-[17%] bottom-[1%] h-[17%]">
          <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-[50%] opacity-90 [background:var(--lux-btn)]" />
          <div className="absolute inset-x-0 bottom-[22%] h-[78%] rounded-[50%] border border-white/60 bg-[linear-gradient(120deg,#ffffff,#dbe8ff_55%,#c9c4fb)] dark:border-white/20 dark:bg-[linear-gradient(120deg,#24315f,#141c3d_55%,#3a2374)]" />
          <div className="lux-shadow absolute inset-x-[14%] bottom-[40%] h-[46%]" />
        </div>

        <Orbit />

        <motion.div style={{ rotateX, rotateY, transformPerspective: 1200 }} className="absolute inset-x-[12%] bottom-[9%] top-[3%]">
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="View next side of the book"
            className="lux-float relative block h-full w-full rounded-3xl [perspective:1400px]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={image.id}
                initial={{ opacity: 0, rotateY: 80, scale: 0.94 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -80, scale: 0.94 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute inset-0 grid place-items-center"
              >
                {image.wide ? (
                  <Image src={image.src} alt={image.alt} width={1536} height={1024} sizes="(min-width: 1024px) 420px, 76vw" className="h-auto w-full rounded-2xl shadow-2xl shadow-blue-950/40" />
                ) : (
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 420px, 76vw" preload={image.id === 1} className="object-contain" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.div>

        <Orbit front />
      </div>

      {/* controls */}
      <div className="relative mt-8 flex items-center justify-between">
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={arrow}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex">
          {bookImages.map((img, i) => (
            <button key={img.id} type="button" onClick={() => setCurrent(i)} aria-label={img.alt} aria-current={i === current} className="rounded-full px-1 py-4">
              <span
                className={`block h-1.5 rounded-full transition-[width] duration-300 ${i === current ? "w-9 [background:var(--lux-btn)]" : "w-3 bg-(--wow-ink)/20"}`}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className={arrow}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* thumbnails */}
      <div className="mt-5 grid grid-cols-4 gap-3 sm:gap-4">
        {bookImages.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={img.alt}
            aria-current={i === current}
            className={`lux-card group relative aspect-square rounded-2xl transition-opacity ${i === current ? "" : "opacity-75 hover:opacity-100"}`}
          >
            {i === current && <span aria-hidden="true" className="lux-border lux-border-strong" />}
            <span className="absolute inset-2 overflow-hidden rounded-xl">
              <Image src={img.src} alt="" fill sizes="120px" className="object-contain transition-transform duration-300 ease-out group-hover:scale-105" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
