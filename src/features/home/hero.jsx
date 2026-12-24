"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Aurora, LuxButton, Wave, container } from "../../components/lux/ui";
import { BookStage } from "./book-stage";
import { heroSlides } from "./data";
import { Eyebrow } from "./ui";

const SLIDE_TIME = 7000;
const spring = { stiffness: 70, damping: 18 };

const controlButton =
  "lux-btn lux-btn-ghost grid h-11 w-11 flex-none place-items-center rounded-full";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = heroSlides[index];

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length),
    []
  );

  /* autoplay: restarts whenever the slide changes, pauses while hovered or focused */
  useEffect(() => {
    if (paused || reduceMotion) return;
    const t = window.setTimeout(() => go(1), SLIDE_TIME);
    return () => window.clearTimeout(t);
  }, [index, paused, reduceMotion, go]);

  /* parallax: motion values only, so moving the mouse never re-renders */
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), spring);
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), spring);
  const { scrollY } = useScroll();
  const auroraY = useTransform(scrollY, [0, 800], [0, reduceMotion ? 0 : 140]);

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width - 0.5);
    pointerY.set((event.clientY - box.top) / box.height - 0.5);
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        pointerX.set(0);
        pointerY.set(0);
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerMove={handlePointerMove}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      /* pulled up so the aurora shows through the glass navbar */
      className="relative isolate -mt-20 overflow-hidden pt-20 [background:var(--lux-hero)]"
    >
      <motion.div className="absolute inset-0 -z-10" style={{ y: auroraY }}>
        <Aurora fade={false} />
      </motion.div>

      <div className={`${container} grid items-center gap-6 pb-24 pt-10 sm:pt-14 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-32 lg:pt-12`}>
        {/* ---------------- TEXT ---------------- */}
        <div className="relative z-10">
          <div className="min-h-[270px] sm:min-h-[320px] lg:min-h-[390px] lg:content-end" aria-live={paused || reduceMotion ? "polite" : "off"}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={slide.id} exit={{ opacity: 0, x: -28 }} transition={{ duration: 0.3 }}>
                <div className="lux-rise">
                  <Eyebrow>{slide.eyebrow}</Eyebrow>
                </div>
                <h1 className="wow-serif mt-4 text-[42px] font-semibold leading-[1.04] tracking-[-0.02em] sm:text-6xl xl:text-[74px]">
                  {slide.title.map((line, i) => (
                    <span key={line} className="lux-rise block" style={{ "--d": `${0.1 + i * 0.12}s` }}>
                      <span className="lux-text block">{line}</span>
                    </span>
                  ))}
                </h1>
                <div className="lux-rise mt-7" style={{ "--d": "0.45s" }}>
                  <LuxButton href={slide.href} arrow className="w-full sm:w-auto sm:px-10">
                    {slide.button}
                  </LuxButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ---------------- CONTROLS ---------------- */}
          <div className="mt-8 flex items-center gap-2.5 sm:gap-5">
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={controlButton}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next slide" className={controlButton}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center">
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index}
                  className="px-1 py-4"
                >
                  <span
                    className="relative block h-1.5 overflow-hidden rounded-full bg-(--wow-ink)/15 transition-[width] duration-500"
                    style={{ width: i === index ? 56 : 18 }}
                  >
                    {i === index && (
                      <motion.span
                        key={`${s.id}-${paused}`}
                        className="absolute inset-0 origin-left rounded-full [background:var(--lux-btn)]"
                        initial={{ scaleX: reduceMotion || paused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: reduceMotion || paused ? 0 : SLIDE_TIME / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>

            <span className="wow-serif whitespace-nowrap text-sm text-(--wow-muted)">
              0{index + 1} / 0{heroSlides.length}
            </span>
          </div>
        </div>

        {/* ---------------- BOOK ---------------- */}
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1200, touchAction: "pan-y" }}
          onPanEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            if (info.offset.x > 60) go(-1);
          }}
          className="mx-auto w-full max-w-[400px] sm:max-w-[460px] lg:max-w-[560px]"
        >
          <BookStage slides={heroSlides} index={index} />
        </motion.div>
      </div>

      <Wave />
    </section>
  );
}
