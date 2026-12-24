"use client";

import { useEffect, useState } from "react";

import { ProductAuthor } from "./product-author";
import { ProductDescription } from "./product-description";
import { ProductHero } from "./product-hero";
import { ProductReviews } from "./product-reviews";
import { ReviewForm } from "./review-form";

/* All text and behaviour unchanged from the previous product page; only the design is new. */

const PRODUCT_SLUG = "whispers-of-wisdom";

async function requestReviews() {
  try {
    const response = await fetch(`/api/reviews?productSlug=${PRODUCT_SLUG}`, { cache: "no-store" });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.message || "Failed to load reviews.");
    return { reviews: data.reviews || [], error: "" };
  } catch (error) {
    return { reviews: null, error: error instanceof Error ? error.message : "Failed to load reviews." };
  }
}

export function ProductView() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    requestReviews().then((result) => {
      if (cancelled) return;
      if (result.reviews) setReviews(result.reviews);
      setLoadError(result.error);
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="lux-product">
      <ProductHero reviewCount={reviews.length} />
      <ProductAuthor />
      <ProductDescription />
      <ProductReviews reviews={reviews} isLoading={isLoading} loadError={loadError} />
      <ReviewForm productSlug={PRODUCT_SLUG} />
    </div>
  );
}
