"use client";

import Image from "next/image";
import { motion } from "motion/react";

/* Original book artwork shown for each hero slide, in the same order as heroSlides. */
const scenes = [
  [{ src: "/book-2.png", className: "left-[21%] top-[7%] w-[58%]" }],
  [
    { src: "/book-3.png", className: "left-[42%] top-[11%] w-[50%] rotate-6" },
    { src: "/book-2.png", className: "left-[9%] top-[8%] w-[54%] -rotate-3" },
  ],
  [
    { src: "/books-4.png", wide: true, className: "left-[2%] top-[13%] w-[70%] -rotate-6 overflow-hidden rounded-2xl shadow-2xl" },
    { src: "/book-2.png", className: "left-[45%] top-[20%] w-[48%] rotate-3" },
  ],
];

export function BookStage({ slides, index }) {
  return (
    <div className="lux-book-in relative aspect-square select-none">
      <div aria-hidden="true" className="lux-spot absolute -inset-[8%]" />
      <div aria-hidden="true" className="lux-ring absolute inset-[7%] opacity-50" />
      <div aria-hidden="true" className="lux-shadow absolute inset-x-[16%] bottom-[2%] h-[13%]" />

      {/* back half of the orbit */}
      <Orbit />

      <div className="lux-float absolute inset-0">
        {scenes.map((images, i) => {
          const active = i === index;
          return (
            <motion.div
              key={slides[i].id}
              aria-hidden={!active}
              className="absolute inset-0"
              initial={false}
              animate={active ? { opacity: 1, x: 0, scale: 1, rotateY: 0 } : { opacity: 0, x: 50, scale: 0.88, rotateY: -30 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1200 }}
            >
              {images.map((image, n) => (
                <div key={image.src} className={`absolute ${image.className}`}>
                  <Image
                    src={image.src}
                    alt={n === images.length - 1 ? slides[i].alt : ""}
                    width={image.wide ? 1536 : 1024}
                    height={image.wide ? 1024 : 1536}
                    sizes="(min-width: 1024px) 400px, 280px"
                    preload={i === 0}
                    draggable={false}
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </motion.div>
          );
        })}
      </div>

      {/* front half of the same orbit, passing over the book */}
      <Orbit front />
    </div>
  );
}

export function Orbit({ front = false }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-x-[2%] top-[22%] aspect-square ${front ? "[clip-path:inset(50%_-10%_0_-10%)]" : ""}`}
    >
      <div className="lux-orbit absolute inset-0">
        <div className="lux-ring absolute inset-0 !animate-none" />
        <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_6px_rgba(96,165,250,0.9)]" />
      </div>
    </div>
  );
}
