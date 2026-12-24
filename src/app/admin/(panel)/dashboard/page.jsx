"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, Inbox, Mail, MessageSquareText, RefreshCw, Users } from "lucide-react";

import { ChartCard, Donut, RatingBars, Sparkline, StackedColumns, TrendArea } from "../../../../components/admin/ui/charts";
import { requestInsights } from "../../../../components/admin/ui/insights";
import { Avatar, Badge, IconTile, Item, Notice, Page, PageHeader, Panel, StatCard, StatGrid } from "../../../../components/admin/ui/primitives";

const quickActions = [
  { label: "Manage Books", description: "Add or update books", href: "/admin/books", icon: BookOpen, tone: "blue" },
  { label: "Contact Messages", description: "View contact enquiries", href: "/admin/contact-messages", icon: MessageSquareText, tone: "violet" },
];

const submissionSeries = [
  { key: "messages", name: "Contact Messages" },
  { key: "enquiries", name: "Enquiries" },
  { key: "claims", name: "Journal Claims" },
];

const statusBadge = { NEW: ["info", "New"], READ: ["warn", "Read"], RESOLVED: ["ok", "Resolved"] };

/* Pure request: no state updates, so it is safe to call from an effect. */
async function requestDashboard() {
  try {
    const response = await fetch("/api/admin/dashboard", { method: "GET", cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to load dashboard data.");
    return { data, error: "" };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : "Failed to load dashboard data." };
  }
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(date));
}

/* "4 in the last 30 days", with a percentage only when there is an earlier period to compare. */
function Change({ change }) {
  const { current, percent } = change;
  const Arrow = percent < 0 ? ArrowDownRight : ArrowUpRight;
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {current} in the last 30 days
      {percent !== null && percent !== 0 && (
        <span className={`inline-flex items-center gap-0.5 font-semibold ${percent < 0 ? "text-(--a-err)" : "text-(--a-ok)"}`} title="Compared with the 30 days before">
          <Arrow size={14} aria-hidden="true" />
          {percent > 0 ? "+" : ""}{percent}%
        </span>
      )}
    </span>
  );
}

function RecentList({ title, href, loading, items, empty, children }) {
  return (
    <Panel className="flex h-full flex-col p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Link href={href} aria-label={title} className="adm-icon-btn"><ArrowRight size={16} /></Link>
      </div>
      {loading ? (
        <div role="status" className="space-y-4 py-2">
          <span className="sr-only">Loading</span>
          {[0, 1, 2].map((i) => <span key={i} className="adm-skeleton block h-11" />)}
        </div>
      ) : items.length === 0 ? (
        <p className="grid min-h-32 flex-1 place-items-center text-sm text-(--a-muted)">{empty}</p>
      ) : (
        <ul className="divide-y divide-(--a-line)">{items.map(children)}</ul>
      )}
    </Panel>
  );
}

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const applyResult = useCallback((result) => {
    if (result.data) setDashboard(result.data);
    setError(result.error);
  }, []);

  /* first load (state is only set after the request finishes) */
  useEffect(() => {
    let cancelled = false;
    requestDashboard().then((result) => {
      if (cancelled) return;
      applyResult(result);
      setLoading(false);
    });
    requestInsights().then((result) => {
      if (!cancelled) setInsights(result);
    });
    return () => {
      cancelled = true;
    };
  }, [applyResult]);

  /* Refresh button */
  const fetchDashboard = useCallback(async () => {
    setRefreshing(true);
    setError("");
    const [result, charts] = await Promise.all([requestDashboard(), requestInsights()]);
    applyResult(result);
    setInsights(charts);
    setRefreshing(false);
  }, [applyResult]);

  const stats = dashboard?.stats;
  const chartsLoading = !insights;
  const { users, messages, submissions, ratings } = insights ?? {};
  const isEmpty = (rows, keys = ["value"]) => rows?.every((row) => keys.every((key) => row[key] === 0));

  return (
    <Page>
      <PageHeader
        title="Welcome back, Admin 👋"
        description="Here's an overview of your Whispers of Wisdom store."
        badge={<Badge tone="ok">Database Ready</Badge>}
        actions={
          <button type="button" disabled={refreshing} onClick={() => fetchDashboard()} className="adm-btn adm-btn-primary">
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        }
      />

      {error && <Notice type="error">{error}</Notice>}

      <StatGrid>
        <StatCard title="Total Books" value={stats?.totalBooks ?? 0} description="Books available" icon={BookOpen} tone="blue" loading={loading} note={stats && `${stats.activeBooks} active`} />
        <StatCard title="Total Users" value={stats?.totalUsers ?? 0} description="Registered users" icon={Users} tone="violet" loading={loading} note={users && <Change change={users.change} />}>
          {users && !isEmpty(users.monthly) && <Sparkline data={users.monthly} />}
        </StatCard>
        <StatCard title="Contact Messages" value={stats?.totalMessages ?? 0} description="Messages received" icon={Inbox} tone="cyan" loading={loading} note={messages && <Change change={messages.change} />}>
          {messages && !isEmpty(messages.monthly) && <Sparkline data={messages.monthly} />}
        </StatCard>
        <StatCard title="New Messages" value={stats?.newMessages ?? 0} description="Waiting to be read" icon={Mail} tone="amber" loading={loading} />
      </StatGrid>

      <div className="grid gap-4 lg:gap-5 xl:grid-cols-3">
        <Item className="min-w-0 xl:col-span-2">
          <ChartCard
            title="Submissions by month"
            subtitle="Last 12 months"
            loading={chartsLoading}
            failed={!submissions}
            empty={isEmpty(submissions, ["messages", "enquiries", "claims"])}
            columns={["Month", ...submissionSeries.map((item) => item.name)]}
            rows={submissions?.map((row) => [row.full, row.messages, row.enquiries, row.claims])}
          >
            <StackedColumns data={submissions} series={submissionSeries} />
          </ChartCard>
        </Item>
        <Item className="min-w-0">
          <ChartCard
            title="Message sources"
            subtitle="All contact messages"
            loading={chartsLoading}
            failed={!messages}
            empty={isEmpty(messages?.sources)}
            columns={["Source", "Messages"]}
            rows={messages?.sources.map((row) => [row.name, row.value])}
          >
            <Donut data={messages?.sources} label="messages" />
          </ChartCard>
        </Item>
        <Item className="min-w-0 xl:col-span-2">
          <ChartCard
            title="New users by month"
            subtitle="Last 12 months"
            loading={chartsLoading}
            failed={!users}
            empty={isEmpty(users?.monthly)}
            columns={["Month", "New users"]}
            rows={users?.monthly.map((row) => [row.full, row.value])}
          >
            <TrendArea data={users?.monthly} name="New users" />
          </ChartCard>
        </Item>
        <Item className="min-w-0">
          <ChartCard
            title="Review ratings"
            subtitle="All submitted reviews"
            loading={chartsLoading}
            failed={!ratings}
            empty={isEmpty(ratings)}
            columns={["Rating", "Reviews"]}
            rows={ratings?.map((row) => [row.label, row.value])}
          >
            <RatingBars data={ratings} />
          </ChartCard>
        </Item>
      </div>

      <div className="grid gap-4 lg:gap-5 xl:grid-cols-2">
        <Item className="min-w-0">
          <RecentList title="Recent messages" href="/admin/contact-messages" loading={loading} items={dashboard?.recentMessages ?? []} empty="No messages found">
            {(item) => (
              <li key={item.id} className="flex items-center gap-3 py-3">
                <Avatar>{(item.name || item.email).charAt(0).toUpperCase()}</Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.name || "Community Member"}</p>
                  <p className="truncate text-[13px] text-(--a-muted)">{item.email}</p>
                </div>
                <div className="shrink-0 text-right">
                  <Badge tone={statusBadge[item.status]?.[0]}>{statusBadge[item.status]?.[1] ?? item.status}</Badge>
                  <p className="mt-1 text-xs text-(--a-muted)">{formatDate(item.createdAt)}</p>
                </div>
              </li>
            )}
          </RecentList>
        </Item>
        <Item className="min-w-0">
          <RecentList title="Recent books" href="/admin/books" loading={loading} items={dashboard?.recentBooks ?? []} empty="No books found">
            {(book) => (
              <li key={book.id} className="flex items-center gap-3 py-3">
                <IconTile icon={BookOpen} className="h-10 w-10 rounded-xl" size={17} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{book.title}</p>
                  <p className="truncate text-[13px] text-(--a-muted)">{book.author}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold tabular-nums">£{book.price.toFixed(2)}</p>
                  <p className="mt-1 text-xs text-(--a-muted)">Stock {book.stock}</p>
                </div>
              </li>
            )}
          </RecentList>
        </Item>
      </div>

      <Item>
        <Panel className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Quick Actions</h2>
          <p className="mt-0.5 text-[13px] text-(--a-muted)">Manage your website</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {quickActions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="adm-lift group flex min-h-20 items-center gap-4 rounded-2xl border border-(--a-line) bg-(--a-surface) px-5 py-4 hover:border-(--a-primary)"
              >
                <IconTile icon={item.icon} tone={item.tone} className="h-12 w-12 rounded-2xl" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{item.label}</span>
                  <span className="mt-0.5 block text-[13px] text-(--a-muted)">{item.description}</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-(--a-muted) transition-transform duration-200 group-hover:translate-x-1 group-hover:text-(--a-primary)" />
              </Link>
            ))}
          </div>
        </Panel>
      </Item>
    </Page>
  );
}
