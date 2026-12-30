import { Quote, Star } from "lucide-react";

import { LiveArea } from "../../components/lux/live-area";
import { Reveal, RevealGroup, RevealItem } from "../../components/lux/reveal";
import { SpotlightCard } from "../../components/lux/spotlight-card";
import { Aurora, container } from "../../components/lux/ui";
import { testimonials } from "../home/data";
import { AboutWaves } from "./about-waves";

export function AboutTestimonials() {
  return (
    <LiveArea className="relative overflow-hidden">
      <Aurora />
      <AboutWaves id="about-reviews-wave" className="inset-y-[18%]" />
      <div className={`${container} py-14 lg:py-20`}>
        <Reveal className="mb-10 text-center lg:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-(--wow-brand)">Testimonials</p>
          <h2 className="wow-serif mt-3 text-4xl font-semibold leading-[1.1] tracking-[-0.015em] sm:text-5xl">Read Reviews by My Readers</h2>
        </Reveal>

        <RevealGroup className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <RevealItem key={i}>
              <SpotlightCard tone={i % 2 ? "violet" : "cyan"} className="lux-about-review h-full">
                <figure className="relative flex h-full flex-col items-center p-7 text-center sm:p-10">
                  <Quote aria-hidden="true" className="lux-about-quote self-start" strokeWidth={0} />
                  <blockquote className="wow-serif mt-4 flex-1 text-lg italic leading-relaxed sm:text-xl lg:text-[21px]">{t.text}</blockquote>
                  <figcaption className="mt-7 flex flex-col items-center gap-2">
                    <span role="img" aria-label="5 out of 5 stars" className="flex gap-1">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <Star key={n} className="lux-star lux-about-star h-5 w-5" strokeWidth={1} style={{ animationDelay: `${n * 0.25}s` }} />
                      ))}
                    </span>
                    <b className="wow-serif text-lg">{t.name}</b>
                    <small className="text-(--wow-muted)">{t.role}</small>
                  </figcaption>
                </figure>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </LiveArea>
  );
}
