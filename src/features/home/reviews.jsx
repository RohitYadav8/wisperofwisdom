import { Reveal, RevealGroup, RevealItem } from "../../components/lux/reveal";
import { TiltCard } from "../../components/lux/tilt-card";
import { Aurora, GradientHeading, Wave, container } from "../../components/lux/ui";
import { testimonials } from "./data";
import { Eyebrow, Stars } from "./ui";

function Heading({ eyebrow, children }) {
  return (
    <Reveal className="mb-10 text-center lg:mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <GradientHeading className="mt-3">{children}</GradientHeading>
    </Reveal>
  );
}

export function Testimonials() {
  return (
    <section className="lux-band relative overflow-hidden">
      <Aurora />
      <Wave top />
      <div className={`${container} py-24 lg:py-36`}>
        <Heading eyebrow="Testimonials">Read Reviews by My Readers</Heading>

        <RevealGroup className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <RevealItem key={i}>
              <TiltCard max={3} className="overflow-hidden">
                <figure className="relative flex h-full flex-col items-center p-8 text-center lg:p-12">
                  <span
                    aria-hidden="true"
                    className="wow-serif lux-text pointer-events-none absolute top-1 left-6 select-none text-[170px] leading-none opacity-20"
                  >
                    “
                  </span>
                  <blockquote className="wow-serif relative flex-1 pt-8 text-xl italic leading-relaxed lg:text-[22px]">
                    {t.text}
                  </blockquote>
                  <figcaption className="relative mt-8 flex flex-col items-center gap-2">
                    <Stars className="[&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-amber-500 dark:[&_svg]:text-(--wow-gold)" />
                    <b className="wow-serif text-lg">{t.name}</b>
                    <small className="text-(--wow-muted)">{t.role}</small>
                  </figcaption>
                </figure>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      <Wave />
    </section>
  );
}
