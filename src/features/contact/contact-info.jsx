import { Mail } from "lucide-react";

import { RevealGroup, RevealItem } from "../../components/lux/reveal";
import { SpotlightCard } from "../../components/lux/spotlight-card";
import { contactItems } from "./data";

/* The Address item is shown on the London locator. */
const cards = contactItems.filter((item) => item.title !== "Address");

export function ContactInfo() {
  return (
    <RevealGroup className="grid gap-5">
      {cards.map((item, i) => {
        const Icon = item.icon;
        return (
          <RevealItem key={item.title}>
            <SpotlightCard tone={i % 2 ? "violet" : "blue"} className="p-6 sm:p-7">
              <div className="relative flex items-start gap-3 sm:gap-4">
                <span aria-hidden="true" className="lux-icon h-12 w-12 flex-none rounded-2xl">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-(--wow-gold)">{item.title}</h3>
                  <div className="mt-1.5">
                    {item.lines.map((line) =>
                      line.href ? (
                        <a
                          key={line.text}
                          href={line.href}
                          className="group wow-serif flex min-h-9 items-center gap-2 text-[15px] sm:text-[16px] leading-snug text-(--wow-ink) transition-colors hover:text-(--wow-brand)"
                        >
                          <span className="lux-underline min-w-0 pb-0.5 [overflow-wrap:anywhere]">{line.text}</span>
                          {line.href.startsWith("mailto:") && <Mail aria-hidden="true" className="hidden h-4 w-4 flex-none text-(--wow-brand) sm:block" strokeWidth={1.8} />}
                        </a>
                      ) : (
                        <p key={line.text} className="wow-serif flex min-h-9 items-center text-[16px] leading-snug text-(--wow-ink)">
                          {line.text}
                        </p>
                      )
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
