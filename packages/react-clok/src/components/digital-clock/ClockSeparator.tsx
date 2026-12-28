import { CSSProperties } from "react";

const DEFAULT_CONFIG = {
  size: 10,
  gap: 10,
  color: "#313638",
};

export interface ClockSeparatorProps {
  show?: boolean;
  size?: number;
  gap?: number;
  color?: CSSProperties["color"];
}

export default function ClockSeparator({
  show = true,
  size = DEFAULT_CONFIG.size,
  gap = DEFAULT_CONFIG.gap,
  color = DEFAULT_CONFIG.color,
}: ClockSeparatorProps) {
  if (!show) return null;

  const dot = (
    <div
      data-testid="clock-separator-dot"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        borderRadius: "50%",
      }}
    />
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: `${gap}px`,
      }}
    >
      {dot}
      {dot}
    </div>
  );
}
