import Link from "next/link";
import { requireAuth } from "@/lib/permissions";
import { getUserEnquiries } from "@/lib/dashboard-queries";
import { MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "My Enquiries",
  description: "Track enquiries you have submitted to institutes on EduStay.",
};

const statusConfig = {
  NEW: {
    label: "Submitted",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  CONTACTED: {
    label: "Contacted",
    className: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  },
  CLOSED: {
    label: "Closed",
    className: "bg-muted text-muted-foreground border-border",
  },
} as const;

export default async function MyEnquiriesPage() {
  const session = await requireAuth();
  const enquiries = await getUserEnquiries(session.user.id);

  return (
    <div className="p-6 md:p-8">
      {/* Page header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
          <MessageSquare className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Enquiries</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {enquiries.length > 0
              ? `${enquiries.length} enquir${enquiries.length !== 1 ? "ies" : "y"} submitted`
              : "Track enquiries you have submitted to institutes"}
          </p>
        </div>
      </div>

      {enquiries.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-24 text-center">
          <div className="rounded-full bg-muted p-4">
            <Send className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <h2 className="mt-4 text-xl font-semibold">No enquiries yet</h2>
          <p className="mt-2 max-w-sm text-muted-foreground">
            When you submit an enquiry to an institute, it will appear here so
            you can track its status.
          </p>
          <Link href="/institutes" className="mt-6">
            <Button>Find Institutes</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enquiry) => {
            const config = statusConfig[enquiry.status] ?? statusConfig.NEW;
            const date = new Date(enquiry.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            });

            return (
              <div
                key={enquiry._id}
                className="rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/institutes/${enquiry.institute.slug}`}
                      className="font-semibold text-base hover:text-primary transition-colors line-clamp-1"
                    >
                      {enquiry.institute.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Submitted on {date}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`shrink-0 text-xs font-medium ${config.className}`}
                  >
                    {config.label}
                  </Badge>
                </div>

                <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2 border-l-2 border-muted pl-3 italic">
                  &ldquo;{enquiry.message}&rdquo;
                </p>

                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{enquiry.phone}</span>
                  <span>·</span>
                  <span>{enquiry.email}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
