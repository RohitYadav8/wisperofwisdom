import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const container = "relative mx-auto max-w-[1240px] px-5 sm:px-10";

export function GradientHeading({ children, className = "" }) {
  return (
    <h2 className={`wow-serif lux-text text-4xl font-semibold leading-[1.08] tracking-[-0.015em] sm:text-5xl ${className}`}>
      {children}
    </h2>
  );
}

export function LuxButton({ href, children, variant = "solid", arrow = false, className = "" }) {
  const external = href.startsWith("http");
  /* a plain link scrolls to its section on every click; next/link ignores a repeat click on the same hash */
  const Tag = href.startsWith("#") ? "a" : Link;

  return (
    <Tag
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`lux-btn lux-btn-${variant} group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-center text-[15px] font-semibold ${className}`}
    >
      {children}
      {arrow && <ArrowRight className="h-4 w-4 flex-none transition-transform duration-300 group-hover:translate-x-1.5" />}
    </Tag>
  );
}

/* Slow drifting colour behind a section. The parent needs `relative overflow-hidden`. */
export function Aurora({ fade = true }) {
  return (
    <div aria-hidden="true" className={`lux-aurora ${fade ? "lux-aurora-fade" : ""}`}>
      <i />
      <i />
      <i />
    </div>
  );
}

export const WAVE = "M0 60C240 0 480 0 720 60S1200 120 1440 60S1920 0 2160 60S2640 120 2880 60V120H0Z";

/* Moving wave in the page colour, blending a section into its neighbour. */
export function Wave({ top = false }) {
  return (
    <div aria-hidden="true" className={`lux-wave ${top ? "lux-wave-top" : ""}`}>
      {[0, 1].map((layer) => (
        <svg key={layer} viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={WAVE} fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}
