import Image from "next/image";

import { Reveal } from "../../components/lux/reveal";
import { Aurora, GradientHeading, LuxButton, container } from "../../components/lux/ui";
import { AUTHOR_URL, authorBio } from "./data";

export function Author() {
  return (
    <section className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} py-16 lg:py-28`}>
        <Reveal className="mb-10 text-center lg:mb-16">
          <GradientHeading>Meet The Author</GradientHeading>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal from="left" className="relative">
            <div aria-hidden="true" className="lux-spot absolute -inset-[10%]" />
            <div className="lux-card group relative rounded-[32px] p-3">
              <span aria-hidden="true" className="lux-border" />
              <div className="relative h-[460px] overflow-hidden rounded-[22px] bg-[#111] sm:h-[560px] lg:h-[600px]">
                <Image
                  src="/author.jpg"
                  alt="Santosh Kumar"
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover object-[center_30%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </Reveal>

          <div>
            {authorBio.map((para, i) => (
              <Reveal key={para.slice(0, 20)} delay={i * 0.12}>
                <p className="mb-5 max-w-[580px] text-[16px] leading-relaxed text-(--wow-ink-2)">{para}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <LuxButton href={AUTHOR_URL} arrow className="mt-4">
                Know More About Santosh Kumar
              </LuxButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
