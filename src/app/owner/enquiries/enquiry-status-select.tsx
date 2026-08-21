"use client";

import { useState, useTransition } from "react";
import { updateEnquiryStatus } from "@/actions/enquiry";
import { Loader2 } from "lucide-react";

interface EnquiryStatusSelectProps {
  enquiryId: string;
  currentStatus: "NEW" | "CONTACTED" | "CLOSED";
}

export function EnquiryStatusSelect({ enquiryId, currentStatus }: EnquiryStatusSelectProps) {
  const [status, setStatus] = useState(currentStatus);
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as "NEW" | "CONTACTED" | "CLOSED";
    setStatus(newStatus);

    startTransition(async () => {
      const res = await updateEnquiryStatus(enquiryId, newStatus);
      if (!res.success) {
        setStatus(currentStatus);
        alert(res.message);
      }
    });
  };

  return (
    <div className="relative">
      <select
        value={status}
        onChange={handleStatusChange}
        disabled={isPending}
        className="w-full appearance-none rounded-lg border bg-background px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
      >
        <option value="NEW">New</option>
        <option value="CONTACTED">Contacted</option>
        <option value="CLOSED">Closed</option>
      </select>
      
      {isPending && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      )}
    </div>
  );
}
