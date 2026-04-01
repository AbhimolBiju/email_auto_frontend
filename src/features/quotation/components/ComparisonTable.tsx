import React from "react";
import {
  COMPARISON_SECTIONS,
  CONTENT_COLOR,
  HEADER_BG_COLOR,
} from "../constants/data";

export const ComparisonTable = () => {
  // Styles based on requested typography specs
  const sectionHeaderStyle = {
    fontFamily: "Inter",
    fontWeight: 500, // Medium
    fontSize: "12px",
    lineHeight: "18px",
    letterSpacing: "0.03em", // 3%
    color: "#FFFFFF", // Set to White for contrast against dark background
  };

  return (
    <div className="flex-grow overflow-y-auto border border-slate-100 rounded-lg bg-white custom-scrollbar shadow-inner">
      <table className="w-full border-collapse table-fixed">
        <tbody>
          {COMPARISON_SECTIONS.map((section) => (
            <React.Fragment key={section.title}>
              {/* Updated Header Row with #3D388D background */}
              <tr
                style={{ backgroundColor: HEADER_BG_COLOR }}
                className="sticky top-0 z-10 border-b border-slate-100"
              >
                <td colSpan={6} className="px-4 py-2">
                  <span style={sectionHeaderStyle}>{section.title}</span>
                </td>
              </tr>
              {section.rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
                >
                  <td className="w-[180px] p-2 pl-4">
                    <span
                      style={{ color: "#64748b" }}
                      className="text-[12px] font-bold"
                    >
                      {row.label}
                    </span>
                  </td>
                  {row.values.map((val, vIdx) => (
                    <td
                      key={vIdx}
                      className="p-1.5 text-center border-l border-slate-50"
                    >
                      <div className="bg-[#f7f9fa] py-1.5 px-1 rounded-[4px]">
                        <span
                          style={{ color: CONTENT_COLOR }}
                          className="text-[12px] font-bold"
                        >
                          {val}
                        </span>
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
