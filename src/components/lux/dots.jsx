/* Small drifting light points. Each item: [left %, top %, size px, seconds]. The parent needs `relative`. */
export function Dots({ items }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {items.map(([left, top, size, seconds]) => (
        <span
          key={`${left}-${top}`}
          className="lux-dot"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDuration: `${seconds}s` }}
        />
      ))}
    </div>
  );
}
