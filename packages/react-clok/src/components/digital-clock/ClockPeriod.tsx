import { CSSProperties } from "react";
import { toCssSize } from "../../core/utils";

const DEFAULT_CONFIG = {
  color: "#313638",
  fontSize: "28px",
  fontFamily: "inherit",
  fontWeight: "bold",
  gap: 10,
};

export interface ClockPeriodProps {
  show?: boolean;
  color?: CSSProperties["color"];
  fontSize?: CSSProperties["fontSize"];
  fontFamily?: CSSProperties["fontFamily"];
  fontWeight?: CSSProperties["fontWeight"];
  gap?: number;
}

/** AM or PM. Without an hour, it is invisible but still takes up its space. */
export default function ClockPeriod({
  hour,
  show = true,
  color = DEFAULT_CONFIG.color,
  fontSize = DEFAULT_CONFIG.fontSize,
  fontFamily = DEFAULT_CONFIG.fontFamily,
  fontWeight = DEFAULT_CONFIG.fontWeight,
  gap = DEFAULT_CONFIG.gap,
  ...rest
}: ClockPeriodProps & { hour?: number }) {
  if (!show) return null;

  return (
    <span
      data-testid="clock-period"
      {...rest}
      // Screen readers already get it with the rest of the time
      aria-hidden
      style={{
        alignSelf: "flex-end",
        margin: `0 ${gap}px`,
        color,
        fontSize: toCssSize(fontSize),
        fontFamily,
        fontWeight,
        lineHeight: 1,
        visibility: hour === undefined ? "hidden" : undefined,
      }}
    >
      {toPeriod(hour ?? 0)}
    </span>
  );
}

export function toPeriod(hour: number) {
  return hour < 12 ? "AM" : "PM";
}
