import { CSSProperties, ReactNode } from "react";
import { isPercentage, toCssSize } from "../../core/utils";

export interface ClockFrameProps {
  children?: ReactNode;
  background?: CSSProperties["background"];
  color?: CSSProperties["color"];
  width?: CSSProperties["borderWidth"];
  size?: CSSProperties["width"];
  boxShadow?: CSSProperties["boxShadow"];
}

const DEFAULT_CONFIG = {
  color: "#313638",
  width: "6px",
  size: "300px",
  boxShadow: "0 0 15px rgba(0, 0, 0, 0.3)",
};

// The default border is 6px on the default 300px clock
const BORDER_RATIO = 0.02;

/**
 * Without a width, the border scales with the clock. Borders can't use
 * percentages, so a clock with a percentage size gets the default width.
 */
function getBorderWidth(
  width: ClockFrameProps["width"],
  size: string | number,
): string {
  if (width !== undefined) return toCssSize(width);
  if (isPercentage(size)) return DEFAULT_CONFIG.width;

  return `calc(${toCssSize(size)} * ${BORDER_RATIO})`;
}

export default function ClockFrame({
  children,
  background,
  color = DEFAULT_CONFIG.color,
  width,
  size = DEFAULT_CONFIG.size,
  boxShadow = DEFAULT_CONFIG.boxShadow,
  ...rest
}: ClockFrameProps) {
  return (
    <div
      {...rest}
      style={{
        position: "relative",
        boxSizing: "border-box",
        // The frame is a container so that the numbers can scale with its size
        containerType: "inline-size",
        width: toCssSize(size),
        // A percentage height needs a parent with a height, so follow the width
        ...(isPercentage(size)
          ? { aspectRatio: "1" }
          : { height: toCssSize(size) }),
        background,
        borderStyle: "solid",
        borderWidth: getBorderWidth(width, size),
        borderColor: color,
        borderRadius: "9999px",
        boxShadow,
      }}
    >
      {children}
    </div>
  );
}
