"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import {
  approveInstitute,
} from "@/actions/admin/approve-institute";

import {
  rejectInstitute,
} from "@/actions/admin/reject-institute";

import {
  verifyInstitute,
} from "@/actions/admin/verify-institute";

type InstituteStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

type InstituteAdminActionsProps = {
  instituteId: string;

  status: InstituteStatus;

  isVerified: boolean;
};

export function InstituteAdminActions({
  instituteId,
  status,
  isVerified,
}: InstituteAdminActionsProps) {
  const router = useRouter();

  const [loading, setLoading] =
    useState<string | null>(null);

  async function handleApprove() {
    try {
      setLoading("approve");

      const result =
        await approveInstitute(instituteId);

      if (!result.success) {
        alert(result.message);
        return;
      }

      router.refresh();
    } finally {
      setLoading(null);
    }
  }

  async function handleReject() {
    const confirmed = window.confirm(
      "Are you sure you want to reject this institute?"
    );

    if (!confirmed) return;

    try {
      setLoading("reject");

      const result =
        await rejectInstitute(instituteId);

      if (!result.success) {
        alert(result.message);
        return;
      }

      router.refresh();
    } finally {
      setLoading(null);
    }
  }

  async function handleVerify() {
    try {
      setLoading("verify");

      const result =
        await verifyInstitute(instituteId);

      if (!result.success) {
        alert(result.message);
        return;
      }

      router.refresh();
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {status === "PENDING" && (
        <>
          <Button
            onClick={handleApprove}
            disabled={loading !== null}
          >
            {loading === "approve"
              ? "Approving..."
              : "Approve"}
          </Button>

          <Button
            variant="secondary"
            onClick={handleVerify}
            disabled={loading !== null}
          >
            {loading === "verify"
              ? "Verifying..."
              : "Verify & Approve"}
          </Button>

          <Button
            variant="destructive"
            onClick={handleReject}
            disabled={loading !== null}
          >
            {loading === "reject"
              ? "Rejecting..."
              : "Reject"}
          </Button>
        </>
      )}

      {status === "APPROVED" &&
        !isVerified && (
          <>
            <Button
              onClick={handleVerify}
              disabled={loading !== null}
            >
              {loading === "verify"
                ? "Verifying..."
                : "Verify"}
            </Button>

            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={loading !== null}
            >
              {loading === "reject"
                ? "Rejecting..."
                : "Reject"}
            </Button>
          </>
        )}

      {status === "APPROVED" &&
        isVerified && (
          <>
            <span className="text-sm font-medium text-green-600">
              ✓ Verified
            </span>

            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={loading !== null}
            >
              {loading === "reject"
                ? "Rejecting..."
                : "Reject"}
            </Button>
          </>
        )}

      {status === "REJECTED" && (
        <Button
          onClick={handleApprove}
          disabled={loading !== null}
        >
          {loading === "approve"
            ? "Approving..."
            : "Approve Again"}
        </Button>
      )}
    </div>
  );
}