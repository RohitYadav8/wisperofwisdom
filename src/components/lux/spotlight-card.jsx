"use client";

/* The spotlight position lives in CSS variables, so moving the mouse never re-renders. */
function trackPointer(event) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

/* Glass review card with a gradient border, hover lift and mouse spotlight. tone: "cyan" | "violet" */
export function SpotlightCard({ tone, className = "", children }) {
  return (
    <article onPointerMove={trackPointer} className={`lux-review-card lux-review-${tone} rounded-[28px] ${className}`}>
      <span aria-hidden="true" className="lux-review-wash" />
      <span aria-hidden="true" className="lux-review-spot" />
      <span aria-hidden="true" className="lux-border" />
      {children}
    </article>
  );
}
