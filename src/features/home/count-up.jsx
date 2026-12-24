"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/* Counts from 0 to the number in `value` ("175+" keeps its "+") the first time it is seen.
   It writes to the DOM node directly, so there is no re-render per frame. */
export function CountUp({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduceMotion) return;

    const target = parseInt(value, 10);
    const suffix = value.slice(String(target).length);
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        node.textContent = `${Math.round(n)}${suffix}`;
      },
    });

    return () => {
      controls.stop();
      node.textContent = value;
    };
  }, [inView, reduceMotion, value]);

  return (
    <p className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </p>
  );
}
