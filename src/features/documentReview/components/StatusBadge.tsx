import type { DocumentRecord } from "../types/types";

export const StatusBadge = ({
  status,
}: {
  status: DocumentRecord["status"];
}) => {
  const styles = {
    verified: "bg-[#22c55e] text-white",
    pending: "bg-[#ffb74d] text-white",
    "low-confidence": "bg-[#e2e8f0] text-[#64748b]",
    rejected: "bg-[#ef4444] text-white",
  };

  return (
    <span
      className={`px-4 py-0.5 rounded-full text-[11px] font-semibold capitalize inline-block min-w-[90px] text-center ${styles[status]}`}
    >
      {status === "low-confidence" ? "Low-confidence" : status}
    </span>
  );
};
