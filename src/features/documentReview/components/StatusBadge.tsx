import type { DocumentStatus } from "../types/types";

export const StatusBadge = ({
  status,
}: {
  status: DocumentStatus;
}) => {
  const styles = {
    Verified: "bg-[#22c55e] text-white",
    Pending: "bg-[#ffb74d] text-white",
    "Low-confidence": "bg-[#e2e8f0] text-[#64748b]",
    Rejected: "bg-[#ef4444] text-white",
  } satisfies Record<DocumentStatus, string>;

  return (
    <span
      className={`px-4 py-0.5 rounded-full text-[11px] font-semibold capitalize inline-block min-w-[90px] text-center ${styles[status]}`}
    >
      {status}
    </span>
  );
};
