import { BookOpen, Coffee, ThumbsUp, Users } from "lucide-react";

import { RevealGroup, RevealItem } from "../../components/lux/reveal";
import { TiltCard } from "../../components/lux/tilt-card";
import { container } from "../../components/lux/ui";
import { CountUp } from "./count-up";
import { stats } from "./data";

/* same order as stats */
const icons = [Users, BookOpen, Coffee, ThumbsUp];

export function Stats() {
  return (
    <section className={`${container} pb-20 lg:pb-28`}>
      <RevealGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {stats.map((stat, i) => {
          const Icon = icons[i];
          return (
            <RevealItem key={stat.label}>
              <TiltCard className="flex flex-col items-center px-3 py-8 text-center sm:px-6">
                <span className="lux-icon h-12 w-12 rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <CountUp
                  value={stat.value}
                  className="wow-serif lux-text mt-6 text-[44px] font-semibold leading-none tabular-nums lg:text-6xl"
                />
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-(--wow-muted) sm:text-xs sm:tracking-[0.2em]">
                  {stat.label}
                </p>
              </TiltCard>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
