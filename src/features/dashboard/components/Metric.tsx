import type { MetricCardProps } from "../types";

export function MetricCard({ label, value, change, up }: MetricCardProps) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        padding: "14px 18px",
        minWidth: 130,
        flex: "1 1 130px",
      }}
    >
      {/* Icon placeholder */}
      <div style={{ fontSize: 18, marginBottom: 6, color: "#6366f1" }}>
        {label === "Revenue"
          ? "💲"
          : label.includes("Lead")
            ? "👤"
            : label.includes("Deal")
              ? "🤝"
              : "📄"}
      </div>
      <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>
        {label}
      </div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: "#1e293b",
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 12,
          color: up ? "#16a34a" : "#dc2626",
          display: "flex",
          alignItems: "center",
          gap: 3,
        }}
      >
        <span>{up ? "▲" : "▼"}</span>
        <span>{change} vs last week</span>
      </div>
    </div>
  );
}
