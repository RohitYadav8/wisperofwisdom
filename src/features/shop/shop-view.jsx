"use client";

import { AnimatePresence } from "motion/react";

import { LiveArea } from "../../components/lux/live-area";
import { container } from "../../components/lux/ui";
import { Backdrop } from "../home/latest-reviews";
import { OpenBook } from "../product/product-description";
import { BookCard } from "./book-card";
import { FilterDrawer } from "./filter-drawer";
import { ShopToolbar } from "./shop-toolbar";
import { useShop } from "./use-shop";

const panel = "lux-card relative grid min-h-[260px] place-content-center justify-items-center rounded-[28px] px-6 py-16 text-center text-sm";

/* All visible text is unchanged from the previous shop page. */
export function ShopView() {
  const s = useShop();
  const list = s.viewMode === "list";
  const count = s.filteredBooks.length;
  /* columns left empty by a short grid on desktop: filled with a faint open book */
  const emptyFrom = !list && !s.isLoading && !s.loadError && (count === 1 ? "left-[36%]" : count === 2 ? "left-[69%]" : "");

  return (
    <LiveArea className="relative">
      <Backdrop />

      <div className={`${container} pb-16 pt-6 lg:pb-20 lg:pt-8`}>
        <ShopToolbar s={s} />

        <div className="relative">
          {emptyFrom && (
            <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-0 hidden place-items-center lg:grid ${emptyFrom}`}>
              <span className="lux-spot absolute inset-[4%] opacity-40" />
              <OpenBook id="shop-book" className="lux-shop-float w-[78%] max-w-[520px] opacity-[0.2]" />
            </div>
          )}

          {s.isLoading ? (
            <div className={`${panel} text-(--wow-muted)`}>Loading books...</div>
          ) : s.loadError ? (
            <div role="alert" className="rounded-[28px] border border-red-200 bg-red-50 px-6 py-20 text-center text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300">
              Couldn&apos;t load books: {s.loadError}
            </div>
          ) : count > 0 ? (
            /* the key replays the entrance when the view changes */
            <div key={s.viewMode} className={list ? "relative grid gap-6" : "relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"}>
              {s.filteredBooks.map((book, index) => (
                <BookCard
                  key={book.id}
                  book={book}
                  index={index}
                  list={list}
                  wishlisted={s.wishlist.includes(book.id)}
                  onWishlist={() => s.toggleWishlist(book.id)}
                />
              ))}
            </div>
          ) : (
            <div className={panel}>
              <p className="text-(--wow-muted)">No books found.</p>
              <button type="button" onClick={s.resetFilters} className="lux-btn lux-btn-solid mt-5 min-h-12 rounded-full px-7 font-semibold">
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>{s.filterOpen && <FilterDrawer key="filters" s={s} />}</AnimatePresence>
    </LiveArea>
  );
}
