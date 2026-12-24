"use client";

import { MotionConfig } from "motion/react";

/* Turns off movement in every Motion component for visitors who ask for reduced motion. */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
