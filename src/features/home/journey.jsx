import Image from "next/image";

import { Reveal } from "../../components/lux/reveal";
import { Aurora, GradientHeading, LuxButton, Wave, container } from "../../components/lux/ui";
import { AMAZON_URL, PRODUCT_URL, journeyPrice, journeyText } from "./data";
import { Eyebrow } from "./ui";

export function Journey() {
  return (
    <section className="lux-band relative overflow-hidden">
      <Aurora />
      <Wave top />
      <div className={`${container} grid items-center gap-14 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-40`}>
        <Reveal from="left">
          <Eyebrow>New Editions</Eyebrow>
          <GradientHeading className="mb-5 mt-3">The Journey of Whispers of Wisdom</GradientHeading>
          <p className="max-w-[600px] text-[16px] leading-relaxed text-(--wow-ink-2)">{journeyText}</p>
          <p className="wow-serif mt-6 text-4xl font-semibold text-(--wow-gold)">{journeyPrice}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <LuxButton href={PRODUCT_URL} variant="ghost">
              Quick View
            </LuxButton>
            <LuxButton href={AMAZON_URL} arrow className="lux-btn-shimmer">
              Purchase From Amazon
            </LuxButton>
          </div>
        </Reveal>

        <Reveal from="right" className="relative mx-auto w-full max-w-[420px]">
          <div className="relative aspect-[1/1.08]">
            <div aria-hidden="true" className="lux-spot absolute -inset-[6%]" />
            <div aria-hidden="true" className="lux-ring absolute inset-x-[4%] top-[2%] aspect-square" />

            {/* platform */}
            <div aria-hidden="true" className="absolute inset-x-[8%] bottom-0 h-[21%]">
              <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-[50%] opacity-90 [background:var(--lux-btn)]" />
              <div className="absolute inset-x-0 bottom-[22%] h-[78%] rounded-[50%] border border-white/60 bg-[linear-gradient(120deg,#ffffff,#dbe8ff_55%,#c9c4fb)] dark:border-white/20 dark:bg-[linear-gradient(120deg,#24315f,#141c3d_55%,#3a2374)]" />
              <div className="lux-shadow absolute inset-x-[16%] bottom-[38%] h-[46%]" />
            </div>

            <div className="lux-float absolute inset-x-[10%] bottom-[2%]">
              <Image
                src="/books.png"
                alt="The Journey of Whispers of Wisdom"
                width={330}
                height={462}
                className="h-auto w-full"
              />
            </div>
          </div>
        </Reveal>
      </div>
      <Wave />
    </section>
  );
}
