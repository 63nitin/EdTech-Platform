type InstituteStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

type InstituteStatusBadgeProps = {
  status: InstituteStatus;
};

export function InstituteStatusBadge({
  status,
}: InstituteStatusBadgeProps) {
  const styles = {
    PENDING:
      "bg-yellow-100 text-yellow-800",

    APPROVED:
      "bg-green-100 text-green-800",

    REJECTED:
      "bg-red-100 text-red-800",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}