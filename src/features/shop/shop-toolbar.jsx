"use client";

import { ChevronDown, Filter, Grid2X2, List, Search } from "lucide-react";
import { motion } from "motion/react";

const control = "lux-form-input h-12 rounded-full text-[14px] text-(--wow-ink) outline-none";

/* s: everything returned by useShop() */
export function ShopToolbar({ s }) {
  return (
    <div className="lux-rise lux-card relative mb-8 rounded-[28px] p-4 [--d:0.25s] [animation-duration:0.6s] sm:p-5">
      <span aria-hidden="true" className="lux-border" />
      <div className="relative flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <p role="status" className="wow-serif px-2 text-lg">
          {s.isLoading
            ? "Loading books..."
            : s.filteredBooks.length === 1
              ? "Showing the single result"
              : `Showing ${s.filteredBooks.length} results`}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <div className="lux-field lux-shop-field w-full sm:w-auto sm:min-w-0 sm:basis-40 sm:flex-1 xl:w-[270px] xl:flex-none">
            <label htmlFor="shop-search" className="sr-only">Search books...</label>
            <input
              id="shop-search"
              type="text"
              value={s.search}
              onChange={(e) => s.setSearch(e.target.value)}
              placeholder="Search books..."
              className={`${control} relative w-full pl-12 pr-4 placeholder:text-(--wow-muted)`}
            />
            <Search aria-hidden="true" className="pointer-events-none absolute left-[18px] top-1/2 h-4 w-4 -translate-y-1/2 text-(--wow-brand)" />
          </div>

          <button
            type="button"
            onClick={() => s.setFilterOpen(true)}
            className={`${control} lux-shop-filter group inline-flex flex-1 items-center justify-center gap-2 px-5 font-semibold sm:flex-none`}
          >
            <Filter aria-hidden="true" className="h-4 w-4 text-(--wow-brand) transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            Filters
            {s.activeFilterCount > 0 && (
              <span className="lux-icon h-5 min-w-5 rounded-full px-1.5 text-[11px] font-bold !shadow-none">{s.activeFilterCount}</span>
            )}
          </button>

          <div className="lux-field lux-shop-field order-last w-full sm:order-none sm:w-auto">
            <label htmlFor="shop-sort" className="sr-only">Sort</label>
            <select
              id="shop-sort"
              value={s.sort}
              onChange={(e) => s.setSort(e.target.value)}
              className={`${control} lux-shop-select relative w-full min-w-[200px] cursor-pointer appearance-none pl-5 pr-10 font-medium`}
            >
              <option value="default">Default sorting</option>
              <option value="newest">Newest</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-(--wow-brand)" />
          </div>

          <div className="lux-form-input flex w-fit flex-none items-center rounded-full p-0.5">
            {["grid", "list"].map((mode) => {
              const selected = s.viewMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => s.setViewMode(mode)}
                  aria-label={mode === "grid" ? "Grid view" : "List view"}
                  aria-pressed={selected}
                  className={`relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 ${
                    selected ? "text-white" : "text-(--wow-muted) hover:text-(--wow-ink)"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="shop-view"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="lux-icon absolute inset-0 !rounded-full !shadow-none"
                    />
                  )}
                  {mode === "grid" ? <Grid2X2 aria-hidden="true" className="relative h-4 w-4" /> : <List aria-hidden="true" className="relative h-[17px] w-[17px]" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
