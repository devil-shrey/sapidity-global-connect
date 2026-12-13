import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, ArrowUpDown, Filter } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/site/logo";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  clearStoredAuth,
  ENQUIRY_STATUSES,
  fetchEnquiries,
  getStoredAuth,
  parseApiDate,
  UnauthorizedError,
  updateEnquiryStatus,
  type Enquiry,
  type EnquiryStatus,
} from "@/lib/api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin | Sapidity Enquiries" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const statusStyles: Record<EnquiryStatus, string> = {
  CAPTURED: "bg-yellow-300 text-yellow-950",
  RECEIVED: "bg-orange-400 text-orange-950",
  IN_PROGRESS: "bg-blue-500 text-white",
  RESPONDED: "bg-green-500 text-white",
  CLOSED: "bg-green-500 text-white",
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
});

type CompanySort = "none" | "asc" | "desc";

const nextCompanySort: Record<CompanySort, CompanySort> = {
  none: "asc",
  asc: "desc",
  desc: "none",
};

function formatStatus(status: EnquiryStatus) {
  return status.replace("_", " ");
}

function AdminPage() {
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<Set<EnquiryStatus>>(new Set());
  const [companySort, setCompanySort] = useState<CompanySort>("none");
  const [updatingIds, setUpdatingIds] = useState<Set<number>>(new Set());

  const visibleEnquiries = useMemo(() => {
    if (!enquiries) return [];
    const filtered =
      statusFilter.size === 0 ? enquiries : enquiries.filter((e) => statusFilter.has(e.status));
    if (companySort === "none") return filtered;
    const direction = companySort === "asc" ? 1 : -1;
    // Rows without a company always sink to the bottom.
    return [...filtered].sort((a, b) => {
      const ca = a.company?.trim() ?? "";
      const cb = b.company?.trim() ?? "";
      if (!ca || !cb) return ca ? -1 : cb ? 1 : 0;
      return direction * ca.localeCompare(cb, undefined, { sensitivity: "base" });
    });
  }, [enquiries, statusFilter, companySort]);

  function toggleStatusFilter(status: EnquiryStatus, checked: boolean) {
    setStatusFilter((prev) => {
      const next = new Set(prev);
      if (checked) next.add(status);
      else next.delete(status);
      return next;
    });
  }

  function handleUnauthorized() {
    clearStoredAuth();
    toast.error("Your session has expired. Please sign in again.");
    void navigate({ to: "/", replace: true });
  }

  async function handleStatusChange(enquiry: Enquiry, status: EnquiryStatus) {
    if (status === enquiry.status) return;
    const token = getStoredAuth();
    if (!token) {
      handleUnauthorized();
      return;
    }

    setUpdatingIds((prev) => new Set(prev).add(enquiry.id));
    try {
      const updated = await updateEnquiryStatus(token, enquiry, status);
      setEnquiries((prev) =>
        prev ? prev.map((e) => (e.id === updated.id ? { ...e, status: updated.status } : e)) : prev,
      );
      toast.success(`Enquiry #${enquiry.id} marked ${formatStatus(updated.status)}.`);
    } catch (err) {
      if (err instanceof UnauthorizedError) handleUnauthorized();
      else toast.error(`Could not update enquiry #${enquiry.id}. Please try again.`);
    } finally {
      setUpdatingIds((prev) => {
        const next = new Set(prev);
        next.delete(enquiry.id);
        return next;
      });
    }
  }

  useEffect(() => {
    const token = getStoredAuth();
    if (!token) {
      void navigate({ to: "/", replace: true });
      return;
    }

    let cancelled = false;
    fetchEnquiries(token)
      .then((data) => {
        if (!cancelled) setEnquiries(data);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof UnauthorizedError) {
          clearStoredAuth();
          toast.error("Your session has expired. Please sign in again.");
          void navigate({ to: "/", replace: true });
        } else {
          setError("Could not load enquiries. Please try again.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  function handleLogout() {
    clearStoredAuth();
    void navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/">
            <Logo onDark />
            <span className="sr-only">Sapidity home</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="border border-gold px-5 py-2.5 text-xs font-bold tracking-[0.16em] text-gold uppercase transition-colors hover:bg-gold hover:text-accent-foreground"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground">Enquiries</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Oldest first, by created date. Closed enquiries are hidden after a refresh.
        </p>

        <div className="mt-8 border border-border bg-card">
          {error ? (
            <p className="p-6 text-sm text-destructive">{error}</p>
          ) : enquiries === null ? (
            <p className="p-6 text-sm text-muted-foreground">Loading enquiries…</p>
          ) : enquiries.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">No enquiries yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead
                    aria-sort={
                      companySort === "asc"
                        ? "ascending"
                        : companySort === "desc"
                          ? "descending"
                          : "none"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setCompanySort((s) => nextCompanySort[s])}
                      className="inline-flex items-center gap-1 hover:text-gold"
                      title="Sort by company"
                    >
                      Company
                      {companySort === "asc" ? (
                        <ArrowUp className="h-3.5 w-3.5" />
                      ) : companySort === "desc" ? (
                        <ArrowDown className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />
                      )}
                    </button>
                  </TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        className={cn(
                          "inline-flex items-center gap-1 hover:text-gold",
                          statusFilter.size > 0 && "text-gold",
                        )}
                        title="Filter by status"
                      >
                        Status
                        <Filter className="h-3.5 w-3.5" />
                        {statusFilter.size > 0 && (
                          <span className="text-xs">({statusFilter.size})</span>
                        )}
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {ENQUIRY_STATUSES.map((status) => (
                          <DropdownMenuCheckboxItem
                            key={status}
                            checked={statusFilter.has(status)}
                            onCheckedChange={(checked) => toggleStatusFilter(status, checked)}
                            onSelect={(event) => event.preventDefault()}
                          >
                            {formatStatus(status)}
                          </DropdownMenuCheckboxItem>
                        ))}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          disabled={statusFilter.size === 0}
                          onSelect={() => setStatusFilter(new Set())}
                        >
                          Clear filter
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleEnquiries.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="p-6 text-center text-muted-foreground">
                      No enquiries match the selected status filter.
                    </TableCell>
                  </TableRow>
                )}
                {visibleEnquiries.map((enquiry) => (
                  <TableRow key={enquiry.id}>
                    <TableCell>{enquiry.id}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {dateFormatter.format(parseApiDate(enquiry.createdDate))}
                    </TableCell>
                    <TableCell>{enquiry.name}</TableCell>
                    <TableCell>{enquiry.company || "—"}</TableCell>
                    <TableCell>
                      <a href={`mailto:${enquiry.email}`} className="hover:text-gold">
                        {enquiry.email}
                      </a>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{enquiry.phone || "—"}</TableCell>
                    <TableCell>{enquiry.serviceInterest || "—"}</TableCell>
                    <TableCell className="max-w-md whitespace-pre-wrap">
                      {enquiry.message}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <Select
                        value={enquiry.status}
                        disabled={updatingIds.has(enquiry.id)}
                        onValueChange={(value) =>
                          void handleStatusChange(enquiry, value as EnquiryStatus)
                        }
                      >
                        <SelectTrigger
                          aria-label={`Status for enquiry ${enquiry.id}`}
                          className={cn(
                            "w-36 rounded-none border-0 font-semibold",
                            statusStyles[enquiry.status],
                          )}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ENQUIRY_STATUSES.map((status) => (
                            <SelectItem key={status} value={status}>
                              {formatStatus(status)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </main>
    </div>
  );
}
