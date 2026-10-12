import {
  InstituteStatusBadge,
} from "./institute-status-badge";

import {
  InstituteAdminActions,
} from "./institute-admin-actions";

type InstituteReviewCardProps = {
  institute: {
    id: string;

    name: string;

    description: string;

    category: string;

    city: string;

    state: string;

    email?: string;

    phone?: string;

    status:
      | "PENDING"
      | "APPROVED"
      | "REJECTED";

    isVerified: boolean;

    ownerName?: string;

    ownerEmail?: string;
  };
};

export function InstituteReviewCard({
  institute,
}: InstituteReviewCardProps) {
  return (
    <div className="rounded-xl border p-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold">
              {institute.name}
            </h2>

            <InstituteStatusBadge
              status={institute.status}
            />

            {institute.isVerified ? (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400">
                ✓ Verified
              </span>
            ) : (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 dark:bg-amber-950/50 dark:text-amber-400">
                Verification Pending
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            {institute.category}
          </p>

          <p className="text-sm text-muted-foreground">
            {institute.city},{" "}
            {institute.state}
          </p>

          <p className="mt-4 text-sm">
            {institute.description}
          </p>

          {institute.phone && (
            <p className="mt-3 text-sm">
              Phone: {institute.phone}
            </p>
          )}

          {institute.email && (
            <p className="text-sm">
              Email: {institute.email}
            </p>
          )}

          <div className="mt-4 border-t pt-4">
            <p className="text-sm font-medium">
              Owner Details
            </p>

            {institute.ownerName && (
              <p className="text-sm text-muted-foreground">
                {institute.ownerName}
              </p>
            )}

            {institute.ownerEmail && (
              <p className="text-sm text-muted-foreground">
                {institute.ownerEmail}
              </p>
            )}
          </div>
        </div>

        <div>
          <InstituteAdminActions
            instituteId={institute.id}
            status={institute.status}
            isVerified={
              institute.isVerified
            }
          />
        </div>
      </div>
    </div>
  );
}