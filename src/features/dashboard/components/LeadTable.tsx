import { useState } from "react";
import type { LeadTableProps } from "../types";
import { LeadRow } from "./LeadRow";
export function LeadsTable({ leads }: LeadTableProps) {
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

  const toggleRow = (i: number) => {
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
        className="px-3.5"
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
