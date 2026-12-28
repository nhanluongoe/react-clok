import { CSSProperties } from "react";
import { toCssSize } from "../../core/utils";

export interface ClockHandProps {
  deg: number;
  show?: boolean;
  length?: CSSProperties["height"];
  width?: CSSProperties["width"];
  color?: CSSProperties["color"];
}

export default function ClockHand({
  deg,
  show = true,
  length = 0,
  width = 0,
  color,
  ...rest
}: ClockHandProps) {
  if (!show) return null;

  // The hand is a horizontal bar from the center to the 3 o'clock position
  return (
    <div
      {...rest}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: toCssSize(length),
        height: toCssSize(width),
        backgroundColor: color,
        borderRadius: "16px",
        transformOrigin: "0 0",
        transform: `rotate(${deg - 90}deg) translateY(-50%)`,
      }}
    />
  );
}
