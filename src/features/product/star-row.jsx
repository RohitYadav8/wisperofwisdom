"use client";

import { Star } from "lucide-react";
import { motion } from "motion/react";

/* Gold stars that pop in one after another the first time they are seen. */
export function StarRow({ value, size = 14 }) {
  return (
    <span className="flex gap-[3px]">
      {[1, 2, 3, 4, 5].map((item) => (
        <motion.span
          key={item}
          initial={{ opacity: 0, scale: 0, rotate: -60 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + item * 0.08, ease: "easeOut" }}
        >
          <Star size={size} strokeWidth={1.5} className={item <= value ? "lux-star" : "text-(--wow-muted)/50"} />
        </motion.span>
      ))}
    </span>
  );
}
