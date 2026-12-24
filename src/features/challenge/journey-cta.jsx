import { Rocket } from "lucide-react";

import { Reveal } from "../../components/lux/reveal";
import { LuxButton, container } from "../../components/lux/ui";

export function JourneyCta() {
  return (
    <section className={`${container} py-12 lg:py-16`}>
      <Reveal duration={0.65}>
        <div className="lux-card relative rounded-[32px] p-7 sm:p-10 lg:p-12">
          <Mountains />
          <span aria-hidden="true" className="lux-border" />

          <div className="relative flex flex-col items-center gap-7 text-center lg:flex-row lg:text-left">
            <span aria-hidden="true" className="lux-icon lux-bob h-16 w-16 flex-none rounded-2xl lg:h-20 lg:w-20 lg:rounded-3xl">
              <Rocket className="h-7 w-7 lg:h-9 lg:w-9" strokeWidth={1.7} />
            </span>
            <div className="lg:flex-1">
              <h2 className="wow-serif lux-text text-[32px] font-semibold leading-[1.1] tracking-[-0.015em] sm:text-[42px]">
                A Journey Worth Starting
              </h2>
              <p className="mx-auto mt-2 max-w-[600px] text-[16.5px] leading-relaxed text-(--wow-ink-2) lg:mx-0">
                Success is built on small, consistent steps. Let the daily
                whispers guide you toward your best self—one day at a time.
              </p>
            </div>
            <LuxButton href="#challenge-form" variant="gold" arrow className="lux-btn-shimmer min-h-14 w-full flex-none px-8 sm:w-auto">
              Yes! I Want The Challenge
            </LuxButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* Decorative ridge line along the bottom, behind the content */
function Mountains() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]">
      <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[70%] w-full text-(--wow-brand)">
        <path fill="currentColor" opacity="0.07" d="M0 200V130L140 70 260 128 420 40 560 120 720 58 860 126 1010 30 1200 112V200Z" />
        <path fill="currentColor" opacity="0.09" d="M0 200V170L180 118 320 164 500 100 680 166 840 112 980 160 1100 92 1200 140V200Z" />
      </svg>
    </div>
  );
}
