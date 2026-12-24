"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

/* Section whose looping CSS animations pause while it is off screen (see .lux-live in lux.css). */
export function LiveArea({ children, className = "" }) {
  const ref = useRef(null);
  const live = useInView(ref, { initial: true, margin: "120px" });

  return (
    <section ref={ref} data-live={live} className={`lux-live ${className}`}>
      {children}
    </section>
  );
}
