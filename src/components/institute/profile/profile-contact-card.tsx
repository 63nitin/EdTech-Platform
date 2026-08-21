"use client";

import { Globe, IndianRupee, Mail, Phone, Star, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { EnquiryModal } from "./enquiry-modal";

interface ProfileContactCardProps {
  name: string;
  phone?: string;
  email?: string;
  website?: string;
  rating: number;
  totalReviews: number;
  startingFee: number;
  isVerified: boolean;
  instituteId: string;
}

export function ProfileContactCard({
  name,
  phone,
  email,
  website,
  rating,
  totalReviews,
  startingFee,
  isVerified,
  instituteId,
}: ProfileContactCardProps) {
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  const formattedFee =
    startingFee > 0
      ? `₹${startingFee.toLocaleString("en-IN")}`
      : "Contact for Fee";

  const hasContact = phone || email || website;

  return (
    <div className="sticky top-20 rounded-2xl border bg-card p-6 shadow-lg dark:shadow-none dark:border-border/60">
      {/* Header */}
      <div className="mb-5 border-b pb-4">
        <h3 className="font-bold text-foreground leading-snug line-clamp-2">{name}</h3>
        <div className="mt-2 flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-bold">
            {rating > 0 ? rating.toFixed(1) : "New"}
          </span>
          {totalReviews > 0 && (
            <span className="text-xs text-muted-foreground">
              ({totalReviews} reviews)
            </span>
          )}
          {isVerified && (
            <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600">
              ✓ Verified
            </span>
          )}
        </div>
      </div>

      {/* Fee */}
      <div className="mb-5 rounded-xl bg-primary/5 border border-primary/10 p-4 text-center">
        <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">
          <IndianRupee className="h-3.5 w-3.5" />
          Starting Fee
        </div>
        <p className="text-2xl font-extrabold text-primary">{formattedFee}</p>
        <p className="mt-1 text-xs text-muted-foreground">Per annum / semester</p>
      </div>

      {/* Contact Actions */}
      <div className="flex flex-col gap-2.5">
        <Button 
          className="w-full gap-2 mb-2 font-bold" 
          size="lg"
          onClick={() => setShowEnquiryModal(true)}
        >
          <Send className="h-4 w-4" />
          Enquire Now
        </Button>
        
        {hasContact ? (
          <>
            {phone && (
              <a href={`tel:${phone}`}>
              <Button className="w-full gap-2" size="sm">
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`}>
              <Button variant="outline" className="w-full gap-2" size="sm">
                <Mail className="h-4 w-4" />
                Send Email
              </Button>
            </a>
          )}
          {website && (
            <a
              href={website.startsWith("http") ? website : `https://${website}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="w-full gap-2" size="sm">
                <Globe className="h-4 w-4" />
                Visit Website
              </Button>
            </a>
          )}
          </>
        ) : (
          <div className="rounded-xl border border-dashed bg-muted/30 p-4 text-center mt-2">
            <p className="text-sm text-muted-foreground">
              Direct contact information not available. Please use the Enquire Now button.
            </p>
          </div>
        )}
      </div>

      <EnquiryModal 
        isOpen={showEnquiryModal} 
        onClose={() => setShowEnquiryModal(false)} 
        instituteId={instituteId}
        instituteName={name}
      />

      {/* Disclaimer */}
      <p className="mt-4 text-center text-[11px] text-muted-foreground">
        EduStay does not charge any consultation fee
      </p>
    </div>
  );
}
