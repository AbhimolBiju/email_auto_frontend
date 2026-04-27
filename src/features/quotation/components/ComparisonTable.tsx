import React from "react";
import {
  COMPARISON_SECTIONS,
  CONTENT_COLOR,
  HEADER_BG_COLOR,
} from "../constants/data";

const renderValue = (value: string) => {
  const lower = value.toLowerCase();

  if (lower.includes("excluded")) {
    return <span className="text-[18px] font-bold text-red-500">✕</span>;
  }

  if (lower.includes("included")) {
    return <span className="text-[18px] font-bold text-emerald-500">✓</span>;
  }

  return (
    <span className="text-[12px] font-semibold text-slate-700">{value}</span>
  );
};

const sectionIcons: { [key: string]: string } = {
  "Vehicle Detail": "🚗",
  Benefits: "🎁",
  "Optional Covers": "➕",
};

export const ComparisonTable = () => {
  const sectionHeaderStyle = {
    fontFamily: "Inter",
    fontWeight: 600,
    fontSize: "12px",
    lineHeight: "18px",
    letterSpacing: "0.03em",
    color: "#FFFFFF",
  };

  return (
    <div className="overflow-auto rounded-lg border border-slate-200 bg-white custom-scrollbar shadow-sm">
      <table className="w-full border-collapse table-fixed">
        <tbody>
          {COMPARISON_SECTIONS.map((section) => (
            <React.Fragment key={section.title}>
              <tr
                style={{ backgroundColor: HEADER_BG_COLOR }}
                className="sticky top-0 z-10 border-b border-slate-200"
              >
                <td colSpan={6} className="px-4 py-3">
                  <div
                    style={sectionHeaderStyle}
                    className="flex items-center gap-2"
                  >
                    <span>{sectionIcons[section.title] || "📋"}</span>
                    <span>{section.title}</span>
                  </div>
                </td>
              </tr>
              {section.rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-slate-100 transition-colors bg-white"
                >
                  <td className="w-45 p-1 border-r border-slate-100">
                    <div
                      className="flex items-center justify-center"
                      style={{
                        width: "207.114px",
                        minHeight: "53.8496px",
                        borderRadius: "8.2846px",
                        border: "1.0356px solid #e5e7eb",
                        backgroundColor: "#f7f9fa",
                        margin: "0 auto",
                        padding: "0 8px",
                      }}
                    >
                      <span className="text-[12px] font-semibold text-slate-700">
                        {row.label}
                      </span>
                    </div>
                  </td>
                  {row.values.map((val, vIdx) => (
                    <td
                      key={vIdx}
                      className="p-1 text-center border-r border-slate-100"
                    >
                      <div
                        className="flex items-center justify-center"
                        style={{
                          width: "207.114px",
                          height: "53.8496px",
                          borderRadius: "8.2846px",
                          border: "1.0356px solid #e5e7eb",
                          backgroundColor: "#f7f9fa",
                          margin: "0 auto",
                        }}
                      >
                        {renderValue(val)}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};
