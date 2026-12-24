"use client";

import { useEffect, useState } from "react";
import { Building2, CheckCircle2, Eye, Mail, MessageCircleQuestion, Phone } from "lucide-react";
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

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  useEffect(() => {
    async function loadEnquiries() {
      try {
        setLoading(true);
        setLoadError("");

        const response = await fetch("/api/admin/enquiries", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load enquiries.");
        }
        setEnquiries(Array.isArray(data.enquiries)
          ? data.enquiries
          : []);
      } catch (error) {
        console.error("Failed to load enquiries:", error);
        setLoadError(error instanceof Error
          ? error.message
          : "Failed to load enquiries.");
      } finally {
        setLoading(false);
      }
    }
    loadEnquiries();
  }, []);

  function formatDate(date) {
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(parsedDate);
  }
  const filteredEnquiries = enquiries.filter((enquiry) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query ||
      `${enquiry.firstName} ${enquiry.lastName}`
        .toLowerCase()
        .includes(query) ||
      enquiry.email.toLowerCase().includes(query) ||
      enquiry.mobile.toLowerCase().includes(query) ||
      enquiry.organisation
        ?.toLowerCase()
        .includes(query);
    const matchesStatus = statusFilter === "ALL" ||
      enquiry.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <Page>
        <PageHeader title="Enquiries" description="Manage website enquiries." />

        {loadError && <Notice type="error">{loadError}</Notice>}

        <Item>
          <Panel className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-(--a-line) p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <SearchField value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search enquiries..." className="sm:max-w-md" />
              <SelectField value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Status" wrapClass="sm:min-w-44">
                <option value="ALL">All Enquiries</option>
                <option value="NEW">New</option>
                <option value="READ">Read</option>
              </SelectField>
            </div>

            {loading && <TableSkeleton label="Loading enquiries..." />}

            {!loading && filteredEnquiries.length > 0 && (
              <Table columns={["Name", "Contact", "Organisation", "Date", "Status", { label: "Action", right: true }]}>
                {filteredEnquiries.map((enquiry) => (
                  <Row key={enquiry.id}>
                    <Cell label="Name">
                      <div className="flex items-center gap-3 font-semibold">
                        <Avatar className="h-10 w-10 rounded-full text-sm @max-[56rem]:hidden">{enquiry.firstName.charAt(0).toUpperCase()}</Avatar>
                        <span>{enquiry.firstName} {enquiry.lastName}</span>
                      </div>
                    </Cell>
                    <Cell label="Contact">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2"><Mail size={14} className="shrink-0 text-(--a-muted)" /><span className="min-w-0">{enquiry.email}</span></div>
                        <div className="flex items-center gap-2 text-(--a-muted)"><Phone size={14} className="shrink-0" /><span className="min-w-0">{enquiry.mobile}</span></div>
                      </div>
                    </Cell>
                    <Cell label="Organisation" className="text-(--a-muted)">{enquiry.organisation || "—"}</Cell>
                    <Cell label="Date" className="text-(--a-muted) @min-[56rem]:whitespace-nowrap">{formatDate(enquiry.createdAt)}</Cell>
                    <Cell label="Status">{enquiry.status === "NEW" ? <Badge tone="info">New</Badge> : <Badge tone="ok">Read</Badge>}</Cell>
                    <Cell label="Action" right>
                      <button type="button" onClick={() => setSelectedEnquiry(enquiry)} aria-label="View enquiry" title="View enquiry" className="adm-icon-btn">
                        <Eye size={17} />
                      </button>
                    </Cell>
                  </Row>
                ))}
              </Table>
            )}

            {!loading && loadError && <Empty icon={MessageCircleQuestion} title="This data could not be loaded." />}
            {!loading && !loadError && filteredEnquiries.length === 0 && <Empty icon={MessageCircleQuestion} title="No enquiries found." />}
          </Panel>
        </Item>
      </Page>

      <AnimatePresence>
        {selectedEnquiry && (
          <Dialog key="details" drawer title="Enquiry Details" onClose={() => setSelectedEnquiry(null)} icon={<IconTile icon={MessageCircleQuestion} />}>
            <div className="space-y-6">
              <Detail label="Name">{selectedEnquiry.firstName} {selectedEnquiry.lastName}</Detail>
              <div className="grid gap-6 sm:grid-cols-2">
                <Detail label="Email" icon={Mail}>{selectedEnquiry.email}</Detail>
                <Detail label="Mobile / WhatsApp" icon={Phone}>{selectedEnquiry.mobile}</Detail>
              </div>
              <Detail label="Organisation" icon={Building2}>{selectedEnquiry.organisation || "—"}</Detail>
              <Detail label="Any Question?" boxed>{selectedEnquiry.question || "—"}</Detail>
              <div className="grid gap-6 sm:grid-cols-2">
                <Detail label="Receive Updates" icon={selectedEnquiry.receiveUpdates ? CheckCircle2 : undefined}>{selectedEnquiry.receiveUpdates ? "Yes" : "No"}</Detail>
                <Detail label="Submitted">{formatDate(selectedEnquiry.createdAt)}</Detail>
              </div>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
