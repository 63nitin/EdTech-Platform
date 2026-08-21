import { redirect } from "next/navigation";
import { requireRole } from "@/lib/permissions";
import { getEnquiriesForOwner } from "@/lib/enquiry-queries";
import { EnquiryStatusSelect } from "./enquiry-status-select";
import { formatDistanceToNow } from "date-fns";
import { MessageSquare, Mail, Phone, Building2, Calendar, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface EnquiryItem {
  _id: { toString(): string };
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string;
  institute?: { name: string };
}

export default async function OwnerEnquiriesPage() {
  const session = await requireRole(["OWNER", "ADMIN"]);

  if (!session?.user) {
    redirect("/login");
  }

  const enquiries = await getEnquiriesForOwner();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Student Enquiries</h1>
        <p className="mt-2 text-muted-foreground">
          Manage and track leads from students interested in your institutes.
        </p>
      </div>

      {enquiries.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-24 text-center bg-muted/20">
          <div className="rounded-full bg-muted p-4">
            <MessageSquare className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <h2 className="mt-4 text-xl font-semibold">No Enquiries Yet</h2>
          <p className="mt-2 text-muted-foreground">
            When students submit enquiries through your institute profile, they will appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {enquiries.map((enquiry: EnquiryItem) => (
            <div key={enquiry._id.toString()} className="flex flex-col rounded-xl border bg-card shadow-sm overflow-hidden">
              <div className="border-b bg-muted/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-sm truncate max-w-[200px]">
                      {enquiry.institute?.name || "Unknown Institute"}
                    </span>
                  </div>
                  <Badge variant={enquiry.status === "NEW" ? "default" : enquiry.status === "CONTACTED" ? "secondary" : "outline"} className="text-xs">
                    {enquiry.status}
                  </Badge>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      {enquiry.name}
                    </h3>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <a href={`mailto:${enquiry.email}`} className="hover:text-primary transition-colors truncate">
                      {enquiry.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <a href={`tel:${enquiry.phone}`} className="hover:text-primary transition-colors">
                      {enquiry.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 shrink-0" />
                    <span>{formatDistanceToNow(new Date(enquiry.createdAt), { addSuffix: true })}</span>
                  </div>
                </div>

                <div className="bg-muted/30 p-3 rounded-lg border text-sm mb-5 flex-1">
                  <p className="font-medium text-xs text-muted-foreground mb-1 uppercase tracking-wider">Message</p>
                  <p className="text-foreground/90 whitespace-pre-wrap line-clamp-4">{enquiry.message}</p>
                </div>

                <div className="mt-auto pt-4 border-t">
                  <label className="text-xs font-semibold text-muted-foreground block mb-2">Update Status</label>
                  <EnquiryStatusSelect enquiryId={enquiry._id.toString()} currentStatus={enquiry.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
