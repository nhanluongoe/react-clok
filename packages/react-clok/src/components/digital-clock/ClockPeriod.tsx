import styled from "@emotion/styled";
import { CSSProperties } from "react";
import { styleOptions, toCssSize } from "../../core/utils";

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

const StyledClockPeriod = styled("span", styleOptions)<ClockPeriodProps>`
  align-self: flex-end;
  margin: 0 ${({ gap = DEFAULT_CONFIG.gap }) => gap}px;
  color: ${({ color = DEFAULT_CONFIG.color }) => color};
  font-size: ${({ fontSize = DEFAULT_CONFIG.fontSize }) => toCssSize(fontSize)};
  font-family: ${({ fontFamily = DEFAULT_CONFIG.fontFamily }) => fontFamily};
  font-weight: ${({ fontWeight = DEFAULT_CONFIG.fontWeight }) => fontWeight};
  line-height: 1;
`;

/** AM or PM. Without an hour, it is invisible but still takes up its space. */
export default function ClockPeriod({
  hour,
  show = true,
  ...rest
}: ClockPeriodProps & { hour?: number }) {
  if (!show) return null;

  return (
    <StyledClockPeriod
      data-testid="clock-period"
      {...rest}
      // Screen readers already get it with the rest of the time
      aria-hidden
      style={hour === undefined ? { visibility: "hidden" } : undefined}
    >
      {toPeriod(hour ?? 0)}
    </StyledClockPeriod>
  );
}

export function toPeriod(hour: number) {
  return hour < 12 ? "AM" : "PM";
}
