import Image from "next/image";

import { Dots } from "../../components/lux/dots";
import { LiveArea } from "../../components/lux/live-area";
import { RevealGroup, RevealItem } from "../../components/lux/reveal";
import { Aurora, container } from "../../components/lux/ui";
import { AboutVideo } from "./about-video";
import { AboutWaves } from "./about-waves";

/* Text copied unchanged from the previous About Us page. */
const aboutDescription =
  "The book navigates through foundational elements, strategic blueprints, and fundamental building blocks, emphasising preparation, survival, and sustainable growth. From the initial entrepreneurial journey to market sustainability and celebrating success, it delves into scaling, diversification, and continuous improvement. Sections on personal growth, challenges, positivity, and purpose enrich the entrepreneurial spirit. Culminating in planning for the future, succession, mentorship, and a commitment to excellence, the book serves as a holistic compass for entrepreneurs seeking enduring success and significance. It encapsulates the transformative process of translating one’s vision or entrepreneurial aspirations into tangible success and achievement. This journey involves strategic planning, goal setting, adaptability, overcoming challenges, sustaining growth, and ultimately achieving personal and professional fulfilment. It provides a roadmap where entrepreneurs not only conceptualise their vision but actively work towards realising it, navigating obstacles and celebrating victories along the way.";

const particles = [
  [5, 14, 5, 9],
  [12, 46, 4, 12],
  [20, 8, 4, 10],
  [79, 10, 4, 11],
  [90, 34, 6, 13],
  [95, 12, 4, 9],
  [4, 72, 5, 12],
  [94, 78, 5, 14],
];

export function AboutIntro() {
  return (
    <LiveArea className="relative overflow-hidden">
      <Aurora />
      <AboutWaves id="about-intro-wave" className="top-[38%] h-[340px]" />
      <Dots items={particles} />

      <div className={`${container} py-14 lg:py-20`}>
        <RevealGroup className="mx-auto max-w-[920px] text-center">
          <RevealItem>
            <Image src="/light-logo.png" alt="Whispers of Wisdom" width={150} height={81} className="mx-auto h-auto w-[140px] dark:hidden" />
            <Image src="/logo-dark.png" alt="Whispers of Wisdom" width={150} height={81} className="mx-auto hidden h-auto w-[140px] dark:block" />
          </RevealItem>
          <RevealItem>
            <h2 className="wow-serif mt-7 text-4xl font-semibold leading-[1.1] tracking-[-0.015em] sm:text-5xl lg:text-[56px]">
              Welcome To Whispers Of <span className="lux-about-word">Wisdom</span>
            </h2>
          </RevealItem>
          <RevealItem className="mt-5 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-linear-to-r from-transparent to-(--wow-brand) sm:w-20" />
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-(--wow-brand) sm:text-sm">Unlocking The Path</p>
            <span aria-hidden="true" className="h-px w-10 bg-linear-to-l from-transparent to-(--wow-brand) sm:w-20" />
          </RevealItem>
          <RevealItem>
            <p className="mt-8 text-left text-[16px] leading-[1.9] text-(--wow-ink-2) sm:text-center lg:text-[17px]">
              {aboutDescription}
            </p>
          </RevealItem>
        </RevealGroup>

        <AboutVideo />
      </div>
    </LiveArea>
  );
}
