"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Clock3, Eye, Inbox, Loader2, Mail, MessageSquare, RefreshCw, Trash2, Users } from "lucide-react";
import { AnimatePresence } from "motion/react";

import { Dialog, useConfirm } from "../../../../components/admin/ui/dialog";
import {
  Avatar,
  Badge,
  Cell,
  Detail,
  Empty,
  Item,
  Notice,
  Page,
  PageHeader,
  Panel,
  Row,
  SearchField,
  Segments,
  SelectField,
  StatCard,
  StatGrid,
  Table,
  TableSkeleton,
} from "../../../../components/admin/ui/primitives";

const tabs = [
  {
    label: "All",
    value: "ALL",
  },
  {
    label: "Community",
    value: "COMMUNITY",
  },
  {
    label: "10-Day Challenge",
    value: "TEN_DAY_CHALLENGE",
  },
  {
    label: "Contact",
    value: "CONTACT",
  },
];
const statuses = [
  "NEW",
  "READ",
  "RESOLVED",
];

export default function AdminContactMessagesPage() {
  const { confirm, dialog: confirmDialog } = useConfirm();
  const [submissions, setSubmissions] = useState([]);
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* Fetch submissions */
  const fetchSubmissions = useCallback(async (showRefresh = false) => {
    try {
      setError("");
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      const params = new URLSearchParams();
      if (activeTab !== "ALL") {
        params.set("source", activeTab);
      }
      if (statusFilter !== "ALL") {
        params.set("status", statusFilter);
      }
      if (search.trim()) {
        params.set("search", search.trim());
      }

      const query = params.toString();

      const response = await fetch(`/api/admin/contact-messages${query ? `?${query}` : ""}`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ||
          "Unable to load contact messages.");
      }
      setSubmissions(Array.isArray(data) ? data : data.submissions ?? []);
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to load contact messages.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [activeTab, search, statusFilter]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchSubmissions();
    }, 300);
    return () => {
      window.clearTimeout(timer);
    };
  }, [fetchSubmissions]);

  /* Update status */
  async function updateStatus(submission, status) {
    if (submission.status === status) {
      return;
    }

    try {
      setUpdatingId(submission.id);
      setError("");
      setSuccess("");

      const response = await fetch(`/api/admin/contact-messages/${submission.id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update status.");
      }
      setSubmissions((current) => current.map((item) => item.id === submission.id
        ? {
          ...item,
          status,
        }
        : item));
      setSelectedSubmission((current) => current?.id === submission.id
        ? {
          ...current,
          status,
        }
        : current);
      setSuccess("Status updated successfully.");
      window.setTimeout(() => {
        setSuccess("");
      }, 2500);
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to update status.");
    } finally {
      setUpdatingId(null);
    }
  }

  /* Delete */
  async function deleteSubmission(submission) {
    const confirmed = await confirm(`Delete submission from ${submission.email}?`);
    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(submission.id);
      setError("");
      setSuccess("");

      const response = await fetch(`/api/admin/contact-messages/${submission.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to delete submission.");
      }
      setSubmissions((current) => current.filter((item) => item.id !== submission.id));
      if (selectedSubmission?.id === submission.id) {
        setSelectedSubmission(null);
      }
      setSuccess("Submission deleted successfully.");
      window.setTimeout(() => {
        setSuccess("");
      }, 2500);
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to delete submission.");
    } finally {
      setDeletingId(null);
    }
  }

  /* Open details */
  function openDetails(submission) {
    setSelectedSubmission(submission);
    if (submission.status === "NEW") {
      void updateStatus(submission, "READ");
    }
  }

  /* Counts */
  const counts = useMemo(() => {
    return {
      total: submissions.length,
      new: submissions.filter((item) => item.status === "NEW").length,
      read: submissions.filter((item) => item.status === "READ").length,
      resolved: submissions.filter((item) => item.status === "RESOLVED").length,
    };
  }, [submissions]);

  return (
    <>
      <Page>
        <PageHeader
          eyebrow="Communication"
          title="Contact Messages"
          description="Manage community signups, 10-day challenge registrations, and contact form messages."
          actions={
            <button type="button" onClick={() => void fetchSubmissions(true)} disabled={refreshing} className="adm-btn adm-btn-ghost">
              <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
              Refresh
            </button>
          }
        />

        {error && <Notice type="error">{error}</Notice>}
        {success && <Notice type="success">{success}</Notice>}

        <StatGrid>
          <StatCard title="Total" value={counts.total} icon={Inbox} tone="blue" loading={loading} />
          <StatCard title="New" value={counts.new} icon={Mail} tone="cyan" loading={loading} />
          <StatCard title="Read" value={counts.read} icon={Eye} tone="amber" loading={loading} />
          <StatCard title="Resolved" value={counts.resolved} icon={CheckCircle2} tone="green" loading={loading} />
        </StatGrid>

        <Item>
          <Panel className="overflow-hidden">
            <div className="space-y-4 border-b border-(--a-line) p-4 sm:p-5">
              <div className="flex">
                <Segments id="message-source" label="Source" options={tabs.map((tab) => [tab.value, tab.label])} value={activeTab} onChange={setActiveTab} />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <SearchField type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email or message..." className="sm:max-w-md" />
                <SelectField value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Status" wrapClass="sm:min-w-44">
                  <option value="ALL">All Statuses</option>
                  <option value="NEW">New</option>
                  <option value="READ">Read</option>
                  <option value="RESOLVED">Resolved</option>
                </SelectField>
              </div>
            </div>

            {loading ? (
              <TableSkeleton label="Loading messages..." />
            ) : error && submissions.length === 0 ? (
              <Empty icon={Inbox} title="This data could not be loaded." />
            ) : submissions.length === 0 ? (
              <Empty icon={Inbox} title="No messages found">There are currently no submissions matching your selected filters.</Empty>
            ) : (
              <Table columns={["User", "Source", "Message", "Date", "Status", { label: "Actions", right: true }]}>
                {submissions.map((submission) => (
                  <Row key={submission.id}>
                    <Cell label="User">
                      <div className="flex items-center gap-3">
                        <Avatar>{getInitial(submission.name, submission.email)}</Avatar>
                        <div className="min-w-0">
                          <p className="font-semibold">{submission.name || "Community Member"}</p>
                          <p className="mt-0.5 text-[13px] text-(--a-muted) [overflow-wrap:anywhere]">{submission.email}</p>
                        </div>
                      </div>
                    </Cell>
                    <Cell label="Source"><SourceBadge source={submission.source} /></Cell>
                    <Cell label="Message"><p className="line-clamp-2 max-w-xs @min-[56rem]:min-w-52 text-(--a-muted)">{submission.message || getDefaultMessage(submission.source)}</p></Cell>
                    <Cell label="Date">
                      <div className="flex items-center gap-2 text-(--a-muted) @min-[56rem]:whitespace-nowrap"><Clock3 size={14} className="shrink-0" />{formatDate(submission.createdAt)}</div>
                    </Cell>
                    <Cell label="Status">
                      <StatusSelect
                        value={submission.status}
                        disabled={updatingId === submission.id}
                        onChange={(event) => void updateStatus(submission, event.target.value)}
                        aria-label={`Status for ${submission.email}`}
                      />
                    </Cell>
                    <Cell label="Actions" right>
                      <div className="flex gap-2 @min-[56rem]:justify-end">
                        <button type="button" onClick={() => openDetails(submission)} title="View details" aria-label="View details" className="adm-icon-btn"><Eye size={16} /></button>
                        <button type="button" onClick={() => void deleteSubmission(submission)} disabled={deletingId === submission.id} title="Delete" aria-label="Delete" className="adm-icon-btn is-danger">
                          {deletingId === submission.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                        </button>
                      </div>
                    </Cell>
                  </Row>
                ))}
              </Table>
            )}
          </Panel>
        </Item>
      </Page>

      <AnimatePresence>
        {selectedSubmission && (
          <Dialog
            key="details"
            drawer
            eyebrow="Submission Details"
            title={selectedSubmission.name || "Community Member"}
            icon={<Avatar className="h-11 w-11 rounded-2xl text-base">{getInitial(selectedSubmission.name, selectedSubmission.email)}</Avatar>}
            onClose={() => setSelectedSubmission(null)}
            footer={
              <button type="button" onClick={() => void deleteSubmission(selectedSubmission)} disabled={deletingId === selectedSubmission.id} className="adm-btn adm-btn-danger-soft">
                {deletingId === selectedSubmission.id ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                Delete Submission
              </button>
            }
          >
            <div className="space-y-6">
              {error && <Notice type="error">{error}</Notice>}
              {success && <Notice type="success">{success}</Notice>}
              <div className="grid gap-6 sm:grid-cols-2">
                <Detail label="Name">{selectedSubmission.name || "—"}</Detail>
                <Detail label="Email" icon={Mail}>{selectedSubmission.email}</Detail>
                <Detail label="Source"><SourceBadge source={selectedSubmission.source} /></Detail>
                <Detail label="Submitted">{formatDateTime(selectedSubmission.createdAt)}</Detail>
              </div>
              <Detail label="Message" boxed>{selectedSubmission.message || getDefaultMessage(selectedSubmission.source)}</Detail>
              <div>
                <label htmlFor="submission-status" className="mb-2 block text-xs font-semibold uppercase tracking-[0.06em] text-(--a-muted)">Status</label>
                <SelectField
                  id="submission-status"
                  value={selectedSubmission.status}
                  disabled={updatingId === selectedSubmission.id}
                  onChange={(event) => void updateStatus(selectedSubmission, event.target.value)}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>{formatStatus(status)}</option>
                  ))}
                </SelectField>
              </div>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
      {confirmDialog}
    </>
  );
}

function getInitial(name, email) {
  if (name?.trim()) {
    return name.trim().charAt(0).toUpperCase();
  }
  return email.charAt(0).toUpperCase();
}

function getDefaultMessage(source) {
  if (source === "COMMUNITY") {
    return "Joined the Whispers of Wisdom community.";
  }
  if (source === "TEN_DAY_CHALLENGE") {
    return "Registered for the 10-Day Whispers of Wisdom Challenge.";
  }
  return "No message provided.";
}

function formatStatus(status) {
  if (status === "NEW") {
    return "New";
  }
  if (status === "READ") {
    return "Read";
  }
  return "Resolved";
}

function formatDateTime(date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

const statusTone = { NEW: "adm-tone-info", READ: "adm-tone-warn", RESOLVED: "adm-tone-ok" };

function StatusSelect(props) {
  return (
    <SelectField className={`adm-status ${statusTone[props.value]}`} wrapClass="w-fit" {...props}>
      {statuses.map((status) => (
        <option key={status} value={status}>{formatStatus(status)}</option>
      ))}
    </SelectField>
  );
}

const sources = {
  COMMUNITY: { label: "Community", icon: Users, tone: "violet" },
  TEN_DAY_CHALLENGE: { label: "10-Day Challenge", icon: Clock3, tone: "warn" },
  CONTACT: { label: "Contact", icon: MessageSquare, tone: "info" },
};

function SourceBadge({ source }) {
  const { label, icon, tone } = sources[source];
  return <Badge tone={tone} icon={icon}>{label}</Badge>;
}
