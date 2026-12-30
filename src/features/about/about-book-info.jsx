import { Mail, MapPin, Phone } from "lucide-react";

import { LiveArea } from "../../components/lux/live-area";
import { Reveal, RevealGroup, RevealItem } from "../../components/lux/reveal";
import { SpotlightCard } from "../../components/lux/spotlight-card";
import { Aurora, container } from "../../components/lux/ui";
import { AboutBooks } from "./about-books";

/* Text copied unchanged from the previous About Us page. */
const details = [
  {
    title: "Address",
    icon: MapPin,
    text: "Level 30, The Leadenhall Building, 122 Leadenhall St, London EC3V 4AB",
  },
  {
    title: "Phone",
    icon: Phone,
    text: "Mobile: (+44) - 7454 - 675398",
    href: "tel:+447454675398",
  },
  {
    title: "Email",
    icon: Mail,
    text: "hello@whispersofwisdom.co.uk",
    href: "mailto:hello@whispersofwisdom.co.uk",
  },
];

export function AboutBookInfo() {
  return (
    <LiveArea className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} py-10 lg:py-14`}>
        <Reveal>
          <div className="lux-card relative grid grid-cols-1 items-center gap-8 rounded-[32px] p-4 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
            <span aria-hidden="true" className="lux-border" />

            <AboutBooks />

            <RevealGroup className="relative grid min-w-0 grid-cols-1 gap-3.5">
              <RevealItem className="mb-3 px-1 sm:px-0">
                <p className="text-[15px] font-medium uppercase leading-[1.8] tracking-[0.06em] text-(--wow-ink-2)">
                  Whispers Of Wisdom is a book written for entrepreneurial odyssey
                  that unfolds as an invaluable guide, combining the author&apos;s
                  personal narrative with profound wisdom from mentors.
                </p>
                <div aria-hidden="true" className="mt-5 h-[3px] w-14 rounded-full bg-linear-to-r from-[#00bfff] via-blue-600 to-violet-600" />
              </RevealItem>

              {details.map((d, i) => {
                const Icon = d.icon;
                return (
                  <RevealItem key={d.title}>
                    <SpotlightCard tone={i % 2 ? "violet" : "cyan"} className="group flex items-start gap-3 p-3.5 sm:gap-4 sm:p-5">
                      <span className="lux-icon h-12 w-12 flex-none rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div className="relative min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--wow-brand)">{d.title}</p>
                        {d.href ? (
                          <a href={d.href} className="mt-1 block text-[14px] sm:text-[15px] [overflow-wrap:anywhere] text-(--wow-ink) transition-colors hover:text-(--wow-brand)">
                            {d.text}
                          </a>
                        ) : (
                          <p className="mt-1 text-[14px] text-(--wow-ink) sm:text-[15px]">{d.text}</p>
                        )}
                      </div>
                    </SpotlightCard>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </Reveal>
      </div>
    </LiveArea>
  );
}
