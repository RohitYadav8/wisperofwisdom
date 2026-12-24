"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, Check, Clock3, Loader2, RefreshCw, Star, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { useConfirm } from "../../../../components/admin/ui/dialog";
import {
  Avatar,
  Badge,
  Empty,
  Item,
  Notice,
  Page,
  PageHeader,
  Panel,
  SearchField,
  Segments,
  StatCard,
  StatGrid,
  TableSkeleton,
} from "../../../../components/admin/ui/primitives";

const filters = [
  ["ALL", "All"],
  ["PENDING", "Pending"],
  ["APPROVED", "Approved"],
  ["REJECTED", "Rejected"],
];

const statusTone = { PENDING: "warn", APPROVED: "ok", REJECTED: "err" };
const statusIcon = { PENDING: Clock3, APPROVED: Check, REJECTED: X };

async function requestReviews() {
  try {
    const response = await fetch("/api/admin/reviews", { cache: "no-store" });

    const data = await response.json();

    if (!response.ok || !data.success)
      throw new Error(data.message || "Unable to load reviews.");
    return { reviews: data.reviews || [], error: "" };
  } catch (error) {
    return { reviews: null, error: error instanceof Error ? error.message : "Unable to load reviews." };
  }
}

export default function AdminReviewsPage() {
  const { confirm, dialog: confirmDialog } = useConfirm();
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  /* Load reviews */
  function applyReviews(result) {
    if (result.reviews)
      setReviews(result.reviews);
    setError(result.error);
    setIsLoading(false);
  }

  /* Reload (used after an action). */
  async function loadReviews() {
    setIsLoading(true);
    setError("");
    applyReviews(await requestReviews());
  }

  /* First load: state is only set once the request finishes. */
  useEffect(() => {
    let cancelled = false;
    requestReviews().then((result) => {
      if (cancelled)
        return;
      if (result.reviews)
        setReviews(result.reviews);
      setError(result.error);
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  /* Update status */
  async function updateStatus(reviewId, status) {
    try {
      setLoadingId(reviewId);
      setError("");

      const response = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update review.");
      }
      setReviews((current) => current.map((review) => review.id === reviewId
        ? data.review
        : review));
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to update review.");
    } finally {
      setLoadingId(null);
    }
  }

  /* Delete review */
  async function deleteReview(reviewId) {
    const confirmed = await confirm("Are you sure you want to permanently delete this review?");
    if (!confirmed) {
      return;
    }

    try {
      setLoadingId(reviewId);
      setError("");

      const response = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete review.");
      }
      setReviews((current) => current.filter((review) => review.id !== reviewId));
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to delete review.");
    } finally {
      setLoadingId(null);
    }
  }

  /* Filter */
  const filteredReviews = useMemo(() => {
    const query = search.trim().toLowerCase();
    return reviews.filter((review) => {
      const matchesStatus = filter === "ALL" || review.status === filter;
      const matchesSearch = !query ||
        review.name.toLowerCase().includes(query) ||
        review.email.toLowerCase().includes(query) ||
        review.review.toLowerCase().includes(query) ||
        (review.book?.title || "")
          .toLowerCase()
          .includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [reviews, search, filter]);

  /* Counts */
  const pendingCount = reviews.filter((review) => review.status === "PENDING").length;
  const approvedCount = reviews.filter((review) => review.status === "APPROVED").length;
  const rejectedCount = reviews.filter((review) => review.status === "REJECTED").length;

  /* Date */
  function formatDate(date) {
    try {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(date));
    } catch {
      return "";
    }
  }

  return (
    <>
      <Page>
        <PageHeader
          eyebrow="Admin Panel"
          title="Reviews"
          description="Manage customer reviews submitted for your books."
          actions={
            <button type="button" onClick={loadReviews} disabled={isLoading} className="adm-btn adm-btn-ghost">
              <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
              Refresh
            </button>
          }
        />

        {error && <Notice type="error">{error}</Notice>}

        <StatGrid>
          <StatCard title="Total Reviews" value={reviews.length} icon={Star} tone="blue" loading={isLoading} />
          <StatCard title="Pending" value={pendingCount} icon={Clock3} tone="amber" loading={isLoading} />
          <StatCard title="Approved" value={approvedCount} icon={Check} tone="green" loading={isLoading} />
          <StatCard title="Rejected" value={rejectedCount} icon={X} tone="red" loading={isLoading} />
        </StatGrid>

        <Item>
          <Panel className="flex flex-col gap-3 p-4 sm:p-5 xl:flex-row xl:items-center xl:justify-between">
            <SearchField type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search reviews..." className="xl:max-w-md" />
            <Segments id="review-status" label="Status" options={filters} value={filter} onChange={setFilter} />
          </Panel>
        </Item>

        <Item>
          {isLoading ? (
            <Panel><TableSkeleton label="Loading reviews..." /></Panel>
          ) : error && reviews.length === 0 ? (
            <Panel><Empty icon={Star} title="This data could not be loaded." /></Panel>
          ) : filteredReviews.length === 0 ? (
            <Panel><Empty icon={Star} title="No reviews found">There are no reviews matching your current filters.</Empty></Panel>
          ) : (
            <div className="grid items-start gap-5 xl:grid-cols-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredReviews.map((review) => {
                  const isUpdating = loadingId === review.id;
                  return (
                    <motion.article
                      key={review.id}
                      layout="position"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="adm-card min-w-0 p-5 sm:p-6"
                    >
                      <div className="flex items-start gap-3.5">
                        <Avatar className="h-12 w-12 rounded-2xl text-base">{review.name.charAt(0)}</Avatar>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                            <h3 className="font-semibold [overflow-wrap:anywhere]">{review.name}</h3>
                            <Badge tone={statusTone[review.status]} icon={statusIcon[review.status]}>{review.status}</Badge>
                          </div>
                          <p className="mt-0.5 text-[13px] text-(--a-muted) [overflow-wrap:anywhere]">{review.email}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((value) => (
                            <Star
                              key={value}
                              size={17}
                              fill={value <= review.rating ? "currentColor" : "none"}
                              className={value <= review.rating ? "text-(--a-star)" : "text-(--a-muted) opacity-50"}
                            />
                          ))}
                          <span className="ml-1.5 text-sm font-semibold">{review.rating}/5</span>
                        </div>
                        <p className="text-[13px] text-(--a-muted)">{formatDate(review.createdAt)}</p>
                      </div>

                      {review.book && (
                        <div className="mt-4 flex items-center gap-2.5 text-[13px]">
                          <BookOpen size={15} className="shrink-0 text-(--a-primary)" />
                          <span className="text-(--a-muted)">Book</span>
                          <p className="min-w-0 font-medium">{review.book.title}</p>
                        </div>
                      )}

                      <p className="mt-4 whitespace-pre-wrap rounded-2xl border border-(--a-line) bg-(--a-surface) p-4 text-[14.5px] leading-relaxed [overflow-wrap:anywhere]">{review.review}</p>

                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {review.status !== "APPROVED" && (
                          <button type="button" disabled={isUpdating} onClick={() => updateStatus(review.id, "APPROVED")} className="adm-btn adm-btn-sm adm-btn-ok-soft">
                            {isUpdating ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                            Approve
                          </button>
                        )}
                        {review.status !== "REJECTED" && (
                          <button type="button" disabled={isUpdating} onClick={() => updateStatus(review.id, "REJECTED")} className="adm-btn adm-btn-sm adm-btn-ghost">
                            {isUpdating ? <Loader2 size={14} className="animate-spin" /> : <X size={14} />}
                            Reject
                          </button>
                        )}
                        {review.status !== "PENDING" && (
                          <button type="button" disabled={isUpdating} onClick={() => updateStatus(review.id, "PENDING")} className="adm-btn adm-btn-sm adm-btn-ghost">
                            <Clock3 size={14} />
                            Pending
                          </button>
                        )}
                        <button type="button" disabled={isUpdating} onClick={() => deleteReview(review.id)} className="adm-btn adm-btn-sm adm-btn-danger-soft sm:ml-auto">
                          {isUpdating ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                          Delete
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </Item>
      </Page>
      {confirmDialog}
    </>
  );
}
