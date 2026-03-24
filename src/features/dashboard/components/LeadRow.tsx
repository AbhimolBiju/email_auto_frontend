import type { LeadRowProps } from "../types";
import { StageBar } from "./Stagebar";

export function LeadRow({ lead, selected, onToggle }: LeadRowProps) {
  return (
    <tr
      style={{
        borderBottom: "1px solid #f1f5f9",
        background: selected ? "#f8faff" : "transparent",
      }}
    >
      <td style={{ padding: "10px 12px" }}>
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          style={{ accentColor: "#6366f1", cursor: "pointer" }}
        />
      </td>
      <td style={{ padding: "10px 8px", color: "#6b7280", fontSize: 13 }}>
        {lead.id}
      </td>
      <td style={{ padding: "10px 8px", fontSize: 12, color: "#9ca3af" }}>
        14 mins ago
      </td>
      <td style={{ padding: "10px 8px", fontSize: 12, color: "#9ca3af" }}>
        6 mins ago
      </td>
      <td
        style={{
          padding: "10px 8px",
          fontWeight: 500,
          fontSize: 13,
          color: "#1e293b",
        }}
      >
        {lead.firstName}
      </td>
      <td style={{ padding: "10px 8px" }}>
        <a
          href="#"
          style={{ fontSize: 12, color: "#6366f1", textDecoration: "none" }}
        >
          Website Enquiry "Quick Enquiry Form - Health Insurance"
        </a>
        <div style={{ fontSize: 11, color: "#9ca3af" }}>
          www.Insurancehub.ae
        </div>
      </td>
      <td style={{ padding: "10px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: "#e0e7ff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              color: "#6366f1",
              fontWeight: 600,
            }}
          >
            QM
          </div>
          <span style={{ fontSize: 12, color: "#374151" }}>
            Quality Manager
          </span>
        </div>
      </td>
      <td
        style={{
          padding: "10px 8px",
          fontSize: 12,
          color: "#374151",
          whiteSpace: "nowrap",
        }}
      >
        {lead.phone}
      </td>
      <td style={{ padding: "10px 8px" }}>
        <StageBar
          stage={lead.stage}
          color={lead.stageColor}
          progress={lead.progress}
        />
      </td>
      <td style={{ padding: "10px 8px" }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 18, cursor: "pointer", color: "#d1d5db" }}>
            ♡
          </span>
          <span style={{ fontSize: 18, cursor: "pointer", color: "#9ca3af" }}>
            •••
          </span>
        </div>
      </td>
    </tr>
  );
}
