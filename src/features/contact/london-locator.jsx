"use client";

import { useRef, useState } from "react";
import { MapPin, Minus, Navigation, Plus } from "lucide-react";
import { motion, useInView } from "motion/react";

import { useTilt } from "../../components/lux/tilt-card";
import { contactItems } from "./data";
import { buildings, nodes, pin } from "./london-map";

const address = contactItems.find((item) => item.title === "Address");
const fullAddress = address.lines.map((line) => line.text).join(" ");
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

/* ground grid at the same 2:1 slope as the map, drawn line by line */
const gridLines = Array.from({ length: 13 }, (_, i) => i).flatMap((i) => [
  { i, d: `M${-300 + i * 75} 600L${900 + i * 75} 0` },
  { i, d: `M${-900 + i * 75} 0L${300 + i * 75} 600` },
]);
/* decorative links from the office to nearby towers: raised arcs, so they cannot be read as streets */
const links = nodes.map(
  (node) => `M${pin.x} ${pin.y}Q${(pin.x + node.x) / 2} ${Math.min(pin.y, node.y) - 40} ${node.x} ${node.y}`
);
const particles = [[90, 150], [180, 70], [430, 60], [520, 150], [555, 250], [60, 270], [380, 120], [250, 40]];

const maxZoom = 1.8;
const zoomButton =
  "lux-map-control grid h-11 w-11 place-items-center rounded-full text-(--wow-ink) disabled:cursor-not-allowed disabled:opacity-45";

export function LondonLocator() {
  const ref = useRef(null);
  const tilt = useTilt(3);
  const live = useInView(ref, { margin: "0px 0px -20% 0px" });
  const [zoom, setZoom] = useState(1);
  const [active, setActive] = useState(false);

  function changeZoom(step) {
    setZoom((current) => Math.min(maxZoom, Math.max(1, Math.round((current + step) * 10) / 10)));
  }

  function togglePin() {
    setActive(!active);
    setZoom(active ? 1 : 1.4);
  }

  return (
    <motion.article
      {...tilt}
      ref={ref}
      data-live={live}
      data-active={active}
      className="lux-live lux-map relative rounded-[32px]"
    >
      <div className="relative aspect-[1/1.02] overflow-hidden rounded-t-[32px]">
        {/* ---------- CITY: zooms around the pin ---------- */}
        <div
          aria-hidden="true"
          className="lux-map-zoom absolute inset-x-0 top-0 aspect-square"
          style={{ transform: `scale(${zoom})`, transformOrigin: `${pin.x / 6}% ${pin.y / 6}%` }}
        >
          <svg viewBox="0 0 600 600" className="lux-map-ground absolute inset-0 h-full w-full">
            <defs>
              <pattern id="map-dots" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="matrix(0.9 0.45 -0.9 0.45 0 0)">
                <circle cx="8" cy="8" r="1.5" fill="var(--map-dot)" />
              </pattern>
            </defs>
            <rect width="600" height="600" fill="url(#map-dots)" className="lux-map-fade" />
            {gridLines.map(({ d, i }) => (
              <path key={d} d={d} pathLength="1" className="lux-map-grid" style={{ "--i": i }} />
            ))}
          </svg>

          <div className="lux-map-radar">
            <i />
          </div>

          <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="map-link" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#06b6d4" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="map-office" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#06b6d4" />
                <stop offset="0.45" stopColor="#3b82f6" />
                <stop offset="1" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
            <g className="lux-map-fade">
              {buildings.map((building) => (
                <g key={building.roof} className={building.office ? "lux-map-office" : "lux-map-building"}>
                  <path d={building.left} />
                  <path d={building.right} />
                  <path d={building.roof} />
                </g>
              ))}
            </g>
            {links.map((d, i) => (
              <path key={d} d={d} pathLength="1" className="lux-map-link" style={{ "--i": i }} />
            ))}
            {nodes.map((node, i) => (
              <g key={`${node.x}-${node.y}`} className="lux-map-node" style={{ "--i": i }}>
                <circle cx={node.x} cy={node.y} r="9" />
                <circle cx={node.x} cy={node.y} r="3.5" />
              </g>
            ))}
          </svg>
        </div>

        {/* ---------- PIN: stays put while the city zooms ---------- */}
        <svg aria-hidden="true" viewBox="0 0 600 600" className="absolute inset-x-0 top-0 aspect-square w-full">
          <defs>
            <linearGradient id="map-beam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#22d3ee" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
            </linearGradient>
          </defs>
          {particles.map(([x, y], i) => (
            <circle key={x} cx={x} cy={y} r={i % 2 ? 2 : 2.8} className="lux-map-particle" style={{ "--i": i }} />
          ))}
          <path d={`M${pin.x - 5} ${pin.y}L${pin.x - 20} 0H${pin.x + 20}L${pin.x + 5} ${pin.y}Z`} fill="url(#map-beam)" className="lux-map-beam" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={pin.x} cy={pin.y} rx="120" ry="60" className="lux-map-ring" style={{ "--i": i }} />
          ))}
          <path d={`M${pin.x} ${pin.y}L${pin.x + 92} ${pin.y + 92}V612`} pathLength="1" className="lux-map-cable" />
          <circle cx={pin.x} cy={pin.y} r="5" className="lux-map-tip" />
        </svg>

        <button
          type="button"
          onClick={togglePin}
          aria-pressed={active}
          aria-label={`${address.title}: ${fullAddress}`}
          className="lux-map-pin"
          style={{ left: `${pin.x / 6}%`, top: `${pin.y / 6.12}%` }}
        >
          <span className="lux-map-drop">
            <MapPin aria-hidden="true" strokeWidth={1.6} />
          </span>
        </button>

        <div className="absolute right-4 top-4 flex flex-col gap-2">
          <button type="button" aria-label="Zoom in" disabled={zoom >= maxZoom} onClick={() => changeZoom(0.4)} className={zoomButton}>
            <Plus aria-hidden="true" className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => changeZoom(-0.4)} className={zoomButton}>
            <Minus aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ---------- ADDRESS ---------- */}
      <div className="relative -mt-16 px-4 pb-3 sm:-mt-20 sm:px-6">
        <div className="lux-map-card">
          <div className="lux-map-address rounded-3xl p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span aria-hidden="true" className="lux-icon h-12 w-12 flex-none rounded-2xl">
                <MapPin className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-(--wow-gold)">{address.title}</h3>
                <div className="mt-2 space-y-1">
                  {address.lines.map((line) => (
                    <p key={line.text} className="wow-serif text-[16px] leading-snug text-(--wow-ink)">{line.text}</p>
                  ))}
                </div>
              </div>
            </div>
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="lux-btn lux-btn-solid group mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold"
            >
              Get Directions
              <Navigation aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
            </a>
            <span aria-hidden="true" className="lux-border" />
          </div>
        </div>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 block text-center text-[11px] text-(--wow-muted) hover:text-(--wow-ink)"
        >
          © OpenStreetMap contributors
        </a>
      </div>

      <span aria-hidden="true" className="lux-border" />
    </motion.article>
  );
}
