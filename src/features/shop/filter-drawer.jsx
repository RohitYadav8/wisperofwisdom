"use client";

import { useEffect, useRef } from "react";
import { Check, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";

const chip = (selected) =>
  `flex min-h-12 w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition duration-300 ${
    selected ? "lux-btn-solid" : "lux-form-input text-(--wow-ink-2) hover:text-(--wow-ink)"
  }`;

/* s: everything returned by useShop() */
export function FilterDrawer({ s }) {
  const closeRef = useRef(null);
  const { setFilterOpen } = s;

  /* focus moves into the drawer, Escape closes it, and focus returns to the Filters button */
  useEffect(() => {
    const opener = document.activeElement;
    const onKey = (event) => event.key === "Escape" && setFilterOpen(false);
    closeRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [setFilterOpen]);

  return (
    <>
      <motion.button
        type="button"
        aria-label="Close filters"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => s.setFilterOpen(false)}
        className="fixed inset-0 z-[300] bg-[#020617]/60 backdrop-blur-sm"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 280, damping: 30 }}
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className="lux-shop-drawer fixed right-0 top-0 z-[310] h-full w-full max-w-[420px] overflow-y-auto p-6 sm:p-8"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="lux-icon h-11 w-11 rounded-2xl">
              <SlidersHorizontal className="h-5 w-5" />
            </span>
            <h2 className="wow-serif text-2xl font-semibold">Filters</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => s.setFilterOpen(false)}
            aria-label="Close"
            className="lux-btn lux-btn-ghost grid h-11 w-11 place-items-center rounded-full"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="mt-8 space-y-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-(--wow-gold)">Category</p>
            <div className="space-y-2">
              {s.categories.map((item) => (
                <button type="button" key={item} onClick={() => s.setCategory(item)} aria-pressed={s.category === item} className={chip(s.category === item)}>
                  {item}
                  {s.category === item && <Check className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-(--wow-gold)">Author</p>
            <div className="space-y-2">
              {s.authors.map((item) => (
                <button type="button" key={item} onClick={() => s.setAuthor(item)} aria-pressed={s.author === item} className={chip(s.author === item)}>
                  {item}
                  {s.author === item && <Check className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-(--wow-gold)">Price</p>
              <span className="text-sm font-semibold">Up to £{s.maxPrice}</span>
            </div>
            <input
              type="range"
              min={0}
              max={s.highestPrice}
              step={5}
              value={s.maxPrice}
              onChange={(e) => s.setMaxPrice(Number(e.target.value))}
              aria-label="Price"
              className="w-full h-6 cursor-pointer accent-(--wow-brand)"
            />
            <div className="mt-2 flex justify-between text-xs text-(--wow-muted)">
              <span>£0</span>
              <span>£{s.highestPrice}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-(--wow-line) pt-6">
          <button type="button" onClick={s.resetFilters} className="lux-btn lux-btn-ghost h-12 rounded-full text-sm font-semibold">
            Reset
          </button>
          <button type="button" onClick={() => s.setFilterOpen(false)} className="lux-btn lux-btn-solid h-12 rounded-full text-sm font-semibold">
            Apply
          </button>
        </div>
      </motion.aside>
    </>
  );
}
