import Image from "next/image";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";

import { Reveal } from "../../components/lux/reveal";
import { Aurora, container } from "../../components/lux/ui";
import { Eyebrow } from "../home/ui";

const SOCIAL_LINKS = [
  { label: "Santosh Kumar on Facebook", href: "https://www.facebook.com/santkmis", icon: FaFacebookF },
  { label: "Santosh Kumar on LinkedIn", href: "https://www.linkedin.com/in/santoshkmis/", icon: FaLinkedinIn },
  { label: "Join WhatsApp community", href: "https://chat.whatsapp.com/FnCKsmkw3Q596m2AQ2rZPk", icon: FaWhatsapp },
];

export function ProductAuthor() {
  return (
    <section className="relative overflow-hidden">
      <Aurora />
      <div className={`${container} py-14 lg:py-20`}>
        <Reveal duration={0.65} className="mb-10 text-center lg:mb-14">
          <Eyebrow>About The Author</Eyebrow>
          <h2 className="wow-serif mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.015em] sm:text-5xl">
            Meet The <span className="lux-review-word">Author</span>
          </h2>
        </Reveal>

        <div className="lux-card relative grid items-center gap-10 rounded-[36px] p-6 sm:p-12 lg:grid-cols-[320px_1px_1fr] lg:gap-14">
          <span aria-hidden="true" className="lux-border" />

          <Reveal from="left" duration={0.7} className="mx-auto w-full max-w-[320px] text-center">
            <div className="lux-card group relative rounded-[30px] p-2.5">
              <span aria-hidden="true" className="lux-border lux-border-strong" />
              <div className="relative h-[350px] overflow-hidden rounded-[22px] bg-[#111]">
                <Image
                  src="/author.jpg"
                  alt="Santosh Kumar"
                  fill
                  sizes="320px"
                  className="object-cover object-[center_25%] transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>
            </div>
            <h3 className="wow-serif mt-6 text-2xl font-semibold">Santosh Kumar</h3>
            <div className="mt-4 flex items-center justify-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-(--wow-line) bg-(--wow-card)/60 text-(--wow-ink-2) transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-transparent hover:bg-[linear-gradient(135deg,#2563eb,#7c3aed)] hover:text-white hover:shadow-[0_10px_26px_-6px_rgba(99,102,241,0.9)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <div aria-hidden="true" className="hidden h-full w-px bg-linear-to-b from-transparent via-violet-500 to-transparent lg:block" />

          <Reveal from="right" duration={0.7} className="text-[16px] leading-[1.9] text-(--wow-ink-2)">
            <p>
              Santosh Kumar has dedicated the entirety of his professional life
              to mastering and teaching the intricacies of strategic business
              management and execution. His journey over the years has
              culminated in a wealth of knowledge and a series of successful
              ventures that have helped businesses grow from the ground up.
            </p>
            <p className="mt-5">
              Santosh&apos;s teachings on strategy development, execution, and
              business growth have reached entrepreneurs across the SME and
              startup sectors, providing practical insights for people looking
              for meaningful transformation.
            </p>
            <p className="mt-5">
              By partnering with Santosh Kumar, you gain access to a body of
              knowledge built around strategy, execution, and sustainable
              business growth.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
