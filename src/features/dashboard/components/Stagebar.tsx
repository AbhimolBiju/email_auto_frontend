import type { StageBarProps } from "../types";

export function StageBar({ stage, color, progress }: StageBarProps) {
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
