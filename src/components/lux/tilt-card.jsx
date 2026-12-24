"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const spring = { stiffness: 180, damping: 20 };

/* Small mouse-driven 3D tilt. Spread the result on a motion element. */
export function useTilt(max = 5) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, spring);
  const rotateY = useSpring(y, spring);

  function handleMove(event) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    y.set(((event.clientX - box.left) / box.width - 0.5) * 2 * max);
    x.set(((event.clientY - box.top) / box.height - 0.5) * -2 * max);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return {
    onPointerMove: handleMove,
    onPointerLeave: reset,
    style: { rotateX, rotateY, transformPerspective: 1000 },
  };
}

/* Glass card with a gradient border, hover lift and the tilt above. */
export function TiltCard({ children, max = 5, className = "" }) {
  const tilt = useTilt(max);

  return (
    <motion.div
      {...tilt}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={`lux-card group h-full rounded-3xl ${className}`}
    >
      <span aria-hidden="true" className="lux-border" />
      {children}
    </motion.div>
  );
}
