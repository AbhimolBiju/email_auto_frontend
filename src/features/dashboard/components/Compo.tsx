import { useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

export const METRICS = [
  { label: "Revenue", value: "AED 3.2k", change: "+9%", up: true },
  { label: "Total Leads", value: "3.2k", change: "+12%", up: true },
  { label: "Qualified Leads", value: "1.2k", change: "+18%", up: true },
  { label: "Pending Deals", value: "845", change: "-8%", up: false },
  { label: "Total Deals", value: "12.5k", change: "+10%", up: true },
  { label: "Policies Issued", value: "24k", change: "+10%", up: true },
];

export const LEADS = [
  {
    id: 175934,
    firstName: "Saud Ismail",
    phone: "+971 52 411 8600",
    stage: "Sales Qualified Leads",
    stageColor: "#22c55e",
    progress: 85,
  },
  {
    id: 175932,
    firstName: "Peter",
    phone: "+971 52 411 8648",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175930,
    firstName: "Peter",
    phone: "+971 53 421 9540",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175929,
    firstName: "Vladimir Drogan",
    phone: "+971 48 244 3211",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175928,
    firstName: "Saranya",
    phone: "+971 42 618 9750",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175926,
    firstName: "Sujith Warrier",
    phone: "+971 52 222 8888",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175924,
    firstName: "Vrishali Naik",
    phone: "+971 55 121 4322",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175925,
    firstName: "Andrew Johnson",
    phone: "+971 52 411 8600",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175925,
    firstName: "James Wong",
    phone: "+971 54 800 1555",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
  {
    id: 175920,
    firstName: "Chris",
    phone: "+971 45 467 9870",
    stage: "Assigned",
    stageColor: "#f59e0b",
    progress: 40,
  },
];

// ─── Subcomponents ────────────────────────────────────────────────────────────

/** Single KPI card at the top */

export function MetricCard({ label, value, change, up }) {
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

/** Horizontal progress bar for stage */
function StageBar({ stage, color, progress }) {
  return (
    <div>
      <div
        style={{
          width: 80,
          height: 6,
          background: "#e5e7eb",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: color,
            borderRadius: 4,
          }}
        />
      </div>
      <div style={{ fontSize: 11, color: "#6b7280", marginTop: 3 }}>
        {stage}
      </div>
    </div>
  );
}

/** A single lead row in the table */
function LeadRow({ lead, selected, onToggle }) {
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

/** The leads table with search + sort */
function LeadsTable({ leads }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(new Set());
  const [allChecked, setAllChecked] = useState(false);

  const filtered = leads.filter(
    (l) =>
      l.firstName.toLowerCase().includes(search.toLowerCase()) ||
      String(l.id).includes(search),
  );

  const toggleAll = () => {
    if (allChecked) {
      setSelected(new Set());
      setAllChecked(false);
    } else {
      setSelected(new Set(filtered.map((_, i) => i)));
      setAllChecked(true);
    }
  };

  const toggleRow = (i) => {
    const next = new Set(selected);
    next.has(i) ? next.delete(i) : next.add(i);
    setSelected(next);
  };

  const headerStyle = {
    padding: "10px 8px",
    fontSize: 12,
    fontWeight: 600,
    color: "#fff",
    background: "#1e2d5a",
    textAlign: "left",
    whiteSpace: "nowrap",
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        border: "1px solid #e5e7eb",
        overflow: "hidden",
      }}
    >
      {/* Toolbar */}
      <div
        style={{
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #f1f5f9",
        }}
      >
        <div>
          <span style={{ fontWeight: 600, fontSize: 16, color: "#1e293b" }}>
            Leads
          </span>
          <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>
            {filtered.length} results found
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: "6px 12px",
            }}
          >
            <span style={{ color: "#9ca3af", fontSize: 14 }}>🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              style={{
                border: "none",
                outline: "none",
                fontSize: 13,
                background: "transparent",
                color: "#374151",
                width: 140,
              }}
            />
          </div>
          <button
            style={{
              background: "#f8faff",
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 12,
              cursor: "pointer",
              color: "#374151",
            }}
          >
            Sort by ▾
          </button>
          <button
            style={{
              background: "#f8faff",
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 12,
              cursor: "pointer",
              color: "#374151",
            }}
          >
            ☰
          </button>
          <button
            style={{
              background: "#f8faff",
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 12,
              cursor: "pointer",
              color: "#374151",
            }}
          >
            ⊞
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}
        >
          <thead>
            <tr>
              <th style={{ ...headerStyle, width: 36 }}>
                <input
                  type="checkbox"
                  checked={allChecked}
                  onChange={toggleAll}
                  style={{ accentColor: "#6366f1" }}
                />
              </th>
              {[
                "ID",
                "Start Date",
                "Modified",
                "First Name",
                "Lead Source",
                "Responsible",
                "Phone",
                "Stage",
                "",
              ].map((h) => (
                <th key={h} style={headerStyle}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead, i) => (
              <LeadRow
                key={i}
                lead={lead}
                selected={selected.has(i)}
                onToggle={() => toggleRow(i)}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Load More */}
      <div
        style={{
          padding: "14px",
          textAlign: "center",
          borderTop: "1px solid #f1f5f9",
        }}
      >
        <button
          style={{
            background: "transparent",
            border: "none",
            color: "#6366f1",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Load More
        </button>
      </div>
    </div>
  );
}

/** Top navigation bar */
function Navbar() {
  return (
    <div
      style={{
        background: "#fff",
        borderBottom: "1px solid #e5e7eb",
        padding: "10px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 16,
          color: "#6366f1",
          letterSpacing: 1,
        }}
      >
        PROMISE{" "}
        <span style={{ fontSize: 10, fontWeight: 400, color: "#9ca3af" }}>
          INSURANCE SERVICES
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 18, cursor: "pointer", color: "#9ca3af" }}>
          🔔
        </span>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#1e293b" }}>
            Joy Abraham
          </div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>Sales Manager</div>
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#6366f1",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
            fontSize: 13,
          }}
        >
          JA
        </div>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function LeadDashboard() {
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      {/* Breadcrumb */}
      <div style={{ padding: "12px 24px", fontSize: 13, color: "#9ca3af" }}>
        Home &gt;{" "}
        <span style={{ color: "#1e293b", fontWeight: 500 }}>Dashboard</span>
      </div>

      <div style={{ padding: "0 24px 32px" }}>
        {/* KPI Cards */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 24,
          }}
        >
          {METRICS.map((m) => (
            <MetricCard key={m.label} {...m} />
          ))}
        </div>

        {/* Leads Table */}
        <LeadsTable leads={LEADS} />
      </div>
    </div>
  );
}
