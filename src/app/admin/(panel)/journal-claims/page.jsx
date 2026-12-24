"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Eye, Loader2, Mail, NotebookTabs, Phone, RefreshCw } from "lucide-react";
import { AnimatePresence } from "motion/react";

import { Dialog } from "../../../../components/admin/ui/dialog";
import {
  Avatar,
  Badge,
  Cell,
  Detail,
  Empty,
  IconTile,
  Item,
  Notice,
  Page,
  PageHeader,
  Panel,
  Row,
  SearchField,
  SelectField,
  Table,
  TableSkeleton,
} from "../../../../components/admin/ui/primitives";

async function requestClaims() {
  try {
    const response = await fetch("/api/admin/journal-claims", { method: "GET", cache: "no-store" });

    const data = await response.json();

    if (!response.ok)
      throw new Error(data.message || "Unable to fetch journal claims.");
    return { claims: data.journalClaims ?? [], error: "" };
  } catch (error) {
    return { claims: null, error: error instanceof Error ? error.message : "Unable to fetch journal claims." };
  }
}

export default function AdminJournalClaimsPage() {
  const [claims, setClaims] = useState([]);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const applyClaims = useCallback((result) => {
    if (result.claims)
      setClaims(result.claims);
    setError(result.error);
    setLoading(false);
    setRefreshing(false);
  }, []);

  /* Reload / Refresh button. */
  const fetchClaims = useCallback(async (showRefresh = false) => {
    if (showRefresh)
      setRefreshing(true);
    else
      setLoading(true);
    setError("");
    applyClaims(await requestClaims());
  }, [applyClaims]);

  /* First load: state is only set once the request finishes. */
  useEffect(() => {
    let cancelled = false;
    requestClaims().then((result) => {
      if (!cancelled)
        applyClaims(result);
    });
    return () => {
      cancelled = true;
    };
  }, [applyClaims]);

  async function updateStatus(claimId, status) {
    try {
      setUpdatingId(claimId);
      setError("");

      const response = await fetch(`/api/admin/journal-claims/${claimId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update journal claim.");
      }
      setClaims((currentClaims) => currentClaims.map((claim) => claim.id === claimId
        ? {
          ...claim,
          status,
        }
        : claim));
      setSelectedClaim((currentClaim) => {
        if (!currentClaim || currentClaim.id !== claimId) {
          return currentClaim;
        }
        return {
          ...currentClaim,
          status,
        };
      });
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to update journal claim.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function openClaim(claim) {
    setSelectedClaim(claim);
    if (claim.status === "NEW") {
      await updateStatus(claim.id, "READ");
    }
  }

  const filteredClaims = useMemo(() => {
    const query = search.trim().toLowerCase();
    return claims.filter((claim) => {
      const fullName = `${claim.firstName} ${claim.lastName}`.toLowerCase();
      const matchesSearch = !query ||
        fullName.includes(query) ||
        claim.email.toLowerCase().includes(query) ||
        claim.phone?.toLowerCase().includes(query) ||
        claim.challenge.toLowerCase().includes(query) ||
        claim.goals.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "ALL" ||
        claim.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [claims, search, statusFilter]);

  function formatDate(value) {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  }

  return (
    <>
      <Page>
        <PageHeader
          title="Journal Claims"
          description="Manage free journal requests."
          actions={
            <button type="button" onClick={() => void fetchClaims(true)} disabled={refreshing} className="adm-btn adm-btn-ghost">
              <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
              Refresh
            </button>
          }
        />

        {error && <Notice type="error">{error}</Notice>}

        <Item>
          <Panel className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-(--a-line) p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <SearchField value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search journal claims..." className="sm:max-w-md" />
              <SelectField value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Status" wrapClass="sm:min-w-44">
                <option value="ALL">All Claims</option>
                <option value="NEW">New</option>
                <option value="READ">Read</option>
              </SelectField>
            </div>

            {loading ? (
              <TableSkeleton />
            ) : error && claims.length === 0 ? (
              <Empty icon={NotebookTabs} title="This data could not be loaded." />
            ) : filteredClaims.length === 0 ? (
              <Empty icon={NotebookTabs} title="No journal claims found." />
            ) : (
              <Table columns={["Name", "Contact", "Challenge", "Date", "Status", { label: "Action", right: true }]}>
                {filteredClaims.map((claim) => (
                  <Row key={claim.id}>
                    <Cell label="Name">
                      <div className="flex items-center gap-3 font-semibold">
                        <Avatar className="h-10 w-10 rounded-full text-sm @max-[56rem]:hidden">{claim.firstName.charAt(0).toUpperCase()}</Avatar>
                        <span>{claim.firstName} {claim.lastName}</span>
                      </div>
                    </Cell>
                    <Cell label="Contact">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2"><Mail size={14} className="shrink-0 text-(--a-muted)" /><span className="min-w-0">{claim.email}</span></div>
                        {claim.phone && (
                          <div className="flex items-center gap-2 text-(--a-muted)"><Phone size={14} className="shrink-0" /><span className="min-w-0">{claim.phone}</span></div>
                        )}
                      </div>
                    </Cell>
                    <Cell label="Challenge"><p title={claim.challenge} className="line-clamp-2 max-w-xs @min-[56rem]:min-w-52 text-(--a-muted)">{claim.challenge}</p></Cell>
                    <Cell label="Date" className="text-(--a-muted) @min-[56rem]:whitespace-nowrap">{formatDate(claim.createdAt)}</Cell>
                    <Cell label="Status">{claim.status === "NEW" ? <Badge tone="info">New</Badge> : <Badge tone="ok">Read</Badge>}</Cell>
                    <Cell label="Action" right>
                      <button type="button" onClick={() => void openClaim(claim)} disabled={updatingId === claim.id} aria-label="View journal claim" title="View journal claim" className="adm-icon-btn">
                        {updatingId === claim.id ? <Loader2 size={17} className="animate-spin" /> : <Eye size={17} />}
                      </button>
                    </Cell>
                  </Row>
                ))}
              </Table>
            )}
          </Panel>
        </Item>
      </Page>

      <AnimatePresence>
        {selectedClaim && (
          <Dialog key="details" drawer title="Journal Claim Details" onClose={() => setSelectedClaim(null)} icon={<IconTile icon={NotebookTabs} tone="violet" />}>
            <div className="space-y-6">
              {error && <Notice type="error">{error}</Notice>}
              <Detail label="Name">{selectedClaim.firstName} {selectedClaim.lastName}</Detail>
              <div className="grid gap-6 sm:grid-cols-2">
                <Detail label="Email" icon={Mail}>{selectedClaim.email}</Detail>
                <Detail label="Phone" icon={Phone}>{selectedClaim.phone || "—"}</Detail>
              </div>
              <Detail label="Biggest Challenge" boxed>{selectedClaim.challenge}</Detail>
              <Detail label="Goals For Next 3-6 Months" boxed>{selectedClaim.goals}</Detail>
              <div className="grid gap-6 sm:grid-cols-2">
                <Detail label="Terms Accepted" icon={selectedClaim.termsAccepted ? CheckCircle2 : undefined}>{selectedClaim.termsAccepted ? "Yes" : "No"}</Detail>
                <Detail label="Marketing Consent" icon={selectedClaim.marketingConsent ? CheckCircle2 : undefined}>{selectedClaim.marketingConsent ? "Yes" : "No"}</Detail>
              </div>
              <Detail label="Submitted">{formatDate(selectedClaim.createdAt)}</Detail>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
