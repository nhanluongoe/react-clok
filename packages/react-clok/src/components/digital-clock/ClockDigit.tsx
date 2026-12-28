import { CSSProperties } from "react";

const DEFAULT_CONFIG = {
  width: 5,
  color: "#313638",
  size: 70,
  gap: 10,
};

export interface ClockDigitProps {
  /** Without a number, the digit is blank but still takes up its space. */
  number?: number;
  width?: number;
  color?: CSSProperties["color"];
  size?: number;
  gap?: number;
  className?: string;
}

type Side = "top" | "right" | "bottom" | "left";

/**
 * A digit is two boxes on top of each other. These are the borders of the top
 * and the bottom box that each number lights up. The boxes share the middle
 * line, so each of them draws half of it.
 */
const LIT_SIDES: Record<number, [Side[], Side[]]> = {
  0: [
    ["top", "right", "left"],
    ["right", "bottom", "left"],
  ],
  1: [["right"], ["right"]],
  2: [
    ["top", "right", "bottom"],
    ["top", "bottom", "left"],
  ],
  3: [
    ["top", "right", "bottom"],
    ["top", "right", "bottom"],
  ],
  4: [
    ["right", "bottom", "left"],
    ["top", "right"],
  ],
  5: [
    ["top", "bottom", "left"],
    ["top", "right", "bottom"],
  ],
  6: [
    ["top", "bottom", "left"],
    ["top", "right", "bottom", "left"],
  ],
  7: [["top", "right"], ["right"]],
  8: [
    ["top", "right", "bottom", "left"],
    ["top", "right", "bottom", "left"],
  ],
  9: [
    ["top", "right", "bottom", "left"],
    ["top", "right", "bottom"],
  ],
};

export default function ClockDigit({
  number,
  width = DEFAULT_CONFIG.width,
  color = DEFAULT_CONFIG.color,
  size = DEFAULT_CONFIG.size,
  gap = DEFAULT_CONFIG.gap,
  ...rest
}: ClockDigitProps) {
  const [top, bottom] = (number !== undefined && LIT_SIDES[number]) || [[], []];

  function boxStyle(litSides: Side[], middle: Side): CSSProperties {
    const borderColor = (side: Side) =>
      litSides.includes(side) ? color : "transparent";
    const borderWidth = (side: Side) =>
      `${side === middle ? width / 2 : width}px`;

    // React can't update a shorthand like `border` together with its parts
    return {
      boxSizing: "border-box",
      width: `${size}px`,
      height: `${size}px`,
      margin: `0 ${gap}px`,
      borderStyle: "solid",
      borderTopWidth: borderWidth("top"),
      borderRightWidth: borderWidth("right"),
      borderBottomWidth: borderWidth("bottom"),
      borderLeftWidth: borderWidth("left"),
      borderTopColor: borderColor("top"),
      borderRightColor: borderColor("right"),
      borderBottomColor: borderColor("bottom"),
      borderLeftColor: borderColor("left"),
    };
  }

  return (
    <div>
      <div
        data-testid="clock-digit-top"
        {...rest}
        style={boxStyle(top, "bottom")}
      />
      <div
        data-testid="clock-digit-bottom"
        {...rest}
        style={boxStyle(bottom, "top")}
      />
    </div>
  );
}
