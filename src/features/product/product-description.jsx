import { Reveal } from "../../components/lux/reveal";
import { GradientHeading, container } from "../../components/lux/ui";

export function ProductDescription() {
  return (
    <section className={`${container} pb-20 lg:pb-28`}>
      <Reveal duration={0.65}>
        <div className="lux-card relative overflow-hidden rounded-[36px] p-7 sm:p-12 lg:p-16">
          <span aria-hidden="true" className="lux-border" />
          <div aria-hidden="true" className="lux-spot absolute -right-24 -top-24 h-[480px] w-[560px] opacity-70" />
          <OpenBook />

          <div className="relative lg:max-w-[66%]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-(--wow-gold)">Description</p>
            <GradientHeading className="mt-3">The Journey of Whispers of Wisdom</GradientHeading>
            <p className="mt-6 text-[16px] leading-[1.9] text-(--wow-ink-2)">
              Embarking on the journey of entrepreneurship can feel both exciting
              and overwhelming. As you face the challenges and opportunities ahead,
              having a trustworthy guide can make all the difference. That&apos;s
              where &quot;Whispers of Wisdom&quot; steps in – it&apos;s a
              comprehensive handbook crafted to empower entrepreneurs to turn
              their dreams into reality and achieve lasting success in the
              competitive world of business.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* Decorative line drawing. By default it sits behind the product text and is hidden on small screens. */
export function OpenBook({ id = "open-book", className = "lux-float pointer-events-none absolute right-10 top-1/2 -mt-[120px] hidden h-[240px] w-[296px] lg:block" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 260" fill="none" className={className}>
      <defs>
        <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#06b6d4" />
          <stop offset="0.5" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id={`${id}-page`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#60a5fa" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id}-line)`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M160 100C128 74 72 68 22 80V214C72 202 128 208 160 234C192 208 248 202 298 214V80C248 68 192 74 160 100Z" fill={`url(#${id}-page)`} />
        <path d="M160 100V234" />
        <path d="M22 94L10 98V230C66 218 124 224 160 246C196 224 254 218 310 230V98L298 94" opacity="0.6" />
        <g opacity="0.55">
          <path d="M46 108C80 102 112 108 138 122M46 132C80 126 112 132 138 146M46 156C80 150 112 156 138 170M46 180C80 174 112 180 138 194" />
          <path d="M274 108C240 102 208 108 182 122M274 132C240 126 208 132 182 146M274 156C240 150 208 156 182 170M274 180C240 174 208 180 182 194" />
        </g>
      </g>
      <g fill="#d4af37">
        <path d="M160 22l4 13 13 4-13 4-4 13-4-13-13-4 13-4z" />
        <path d="M108 40l2.4 7.6L118 50l-7.600 2.400L108 60l-2.400-7.600L98 50l7.600-2.400z" opacity="0.7" />
        <path d="M216 32l2.400 7.600L226 42l-7.600 2.400L216 52l-2.400-7.600L206 42l7.600-2.400z" opacity="0.7" />
      </g>
    </svg>
  );
}
