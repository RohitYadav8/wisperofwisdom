import { BookOpen, Coffee, ThumbsUp, Users } from "lucide-react";

import { LiveArea } from "../../components/lux/live-area";
import { RevealGroup, RevealItem } from "../../components/lux/reveal";
import { TiltCard } from "../../components/lux/tilt-card";
import { Aurora, container } from "../../components/lux/ui";
import { CountUp } from "../home/count-up";
import { stats } from "../home/data";

/* same order as stats */
const icons = [Users, BookOpen, Coffee, ThumbsUp];

export function AboutStats() {
  return (
    <LiveArea className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} pb-16 pt-6 lg:pb-24 lg:pt-8`}>
        <RevealGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat, i) => {
            const Icon = icons[i];
            return (
              <RevealItem key={stat.label}>
                <TiltCard className="flex flex-col items-center px-3 py-7 text-center sm:px-6">
                  <span className="lux-icon h-13 w-13 rounded-full transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <CountUp value={stat.value} className="wow-serif mt-5 text-[42px] font-semibold leading-none tabular-nums lg:text-[54px]" />
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-(--wow-ink-2) sm:text-xs sm:tracking-[0.18em]">
                    {stat.label}
                  </p>
                </TiltCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </LiveArea>
  );
}
