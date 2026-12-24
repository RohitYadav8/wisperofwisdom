import { Mail } from "lucide-react";

import { Dots } from "../../components/lux/dots";
import { LiveArea } from "../../components/lux/live-area";
import { Aurora, Wave, container } from "../../components/lux/ui";
import { ContactImage } from "./contact-image";

const particles = [
  [6, 22, 5, 9],
  [17, 74, 4, 11],
  [34, 12, 4, 10],
  [47, 58, 6, 13],
  [58, 18, 4, 9],
  [72, 82, 5, 12],
  [88, 14, 5, 10],
  [95, 56, 4, 14],
];

export function ContactHero() {
  return (
    <LiveArea className="relative overflow-hidden [background:var(--lux-hero)]">
      <Aurora fade={false} />
      <Dots items={particles} />

      <div className={`${container} grid items-center gap-12 pb-24 pt-12 lg:grid-cols-2 lg:gap-16 lg:pb-32 lg:pt-20`}>
        <div className="text-center lg:text-left">
          <div className="lux-rise">
            <span aria-hidden="true" className="lux-icon lux-bob mx-auto h-14 w-14 rounded-2xl lg:mx-0">
              <Mail className="h-6 w-6" strokeWidth={1.8} />
            </span>
          </div>
          <h1 className="wow-serif lux-rise mt-6 text-[42px] font-semibold leading-[1.05] tracking-[-0.02em] [--d:0.12s] sm:text-6xl lg:text-[60px] xl:text-[68px]">
            Keep In Touch{" "}
            <span className="lux-challenge-word">With Us</span>
          </h1>
          <div className="lux-rise [--d:0.24s]">
            <div aria-hidden="true" className="mx-auto mt-5 h-[3px] w-24 rounded-full bg-linear-to-r from-cyan-500 via-blue-500 to-violet-500 lg:mx-0" />
          </div>
          <p className="lux-rise mx-auto mt-6 max-w-[520px] text-[17px] leading-relaxed text-(--wow-ink-2) [--d:0.36s] sm:text-lg lg:mx-0">
            We&apos;d love to hear from you! Whether you have questions,
            feedback, or just want to share your thoughts about “Whispers of
            Wisdom,” feel free to reach out.
          </p>
        </div>

        <ContactImage />
      </div>

      <Wave />
    </LiveArea>
  );
}
