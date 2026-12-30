/* One period is 1440 units, so moving the 200%-wide drawing by half its width loops without a jump. */
const LINE = "M0 100C240 20 480 20 720 100S1200 180 1440 100S1920 20 2160 100S2640 180 2880 100";
const offsets = [-42, -28, -14, 0, 14, 28, 42];

/* Flowing blue and purple light lines behind a section. Give each use its own id. */
export function AboutWaves({ id, className = "" }) {
  return (
    <div aria-hidden="true" className={`lux-about-waves ${className}`}>
      <svg viewBox="0 0 2880 200" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0" spreadMethod="repeat">
            <stop stopColor="#2563eb" />
            <stop offset="0.35" stopColor="#00bfff" />
            <stop offset="0.7" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {offsets.map((y) => (
          <path
            key={y}
            d={LINE}
            transform={`translate(0 ${y})`}
            stroke={`url(#${id})`}
            strokeWidth={y === 0 ? 2.5 : 1.2}
            strokeOpacity={1 - Math.abs(y) / 56}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}
