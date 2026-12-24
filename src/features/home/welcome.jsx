import { BookOpenText, Compass, Sparkles } from "lucide-react";

import { Reveal, RevealGroup, RevealItem } from "../../components/lux/reveal";
import { TiltCard } from "../../components/lux/tilt-card";
import { Aurora, GradientHeading, container } from "../../components/lux/ui";
import { welcomeItems } from "./data";

/* same order as welcomeItems */
const icons = [BookOpenText, Sparkles, Compass];

export function Welcome() {
  return (
    <section className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} py-16 lg:py-28`}>
        <Reveal className="mx-auto mb-12 max-w-[760px] text-center lg:mb-16">
          <GradientHeading>Welcome to Whispers of Wisdom</GradientHeading>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.3em] text-(--wow-brand)">
            Unlocking The Path
          </p>
          <p className="mt-3 text-(--wow-ink-2)">
            Business Growth Strategies: Building a solid foundation for
            sustainable growth
          </p>
        </Reveal>

        <RevealGroup className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {welcomeItems.map((item, i) => {
            const Icon = icons[i];
            return (
              <RevealItem key={item.title}>
                <TiltCard className="flex flex-col p-6 lg:min-h-[340px] lg:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="lux-icon lux-bob h-14 w-14 rounded-2xl" style={{ animationDelay: `${i * 0.5}s` }}>
                      <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-(--wow-gold)">
                      {item.eyebrow}
                    </span>
                  </div>
                  <h3 className="wow-serif mb-3 mt-7 text-2xl font-semibold leading-tight lg:mt-10">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-(--wow-ink-2)">{item.text}</p>
                </TiltCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
