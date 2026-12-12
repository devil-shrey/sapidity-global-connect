import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Logo } from "@/components/site/logo";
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
  fetchEnquiries,
  getStoredAuth,
  parseApiDate,
  UnauthorizedError,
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

function AdminPage() {
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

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
        <p className="mt-1 text-sm text-muted-foreground">Oldest first, by created date.</p>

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
                  <TableHead>Company</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {enquiries.map((enquiry) => (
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
                    <TableCell
                      className={cn(
                        "font-semibold whitespace-nowrap",
                        statusStyles[enquiry.status],
                      )}
                    >
                      {enquiry.status.replace("_", " ")}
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
