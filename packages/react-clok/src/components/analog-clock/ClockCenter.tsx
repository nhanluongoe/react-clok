import { CSSProperties } from "react";
import { toCssSize } from "../../core/utils";

export interface ClockCenterProps {
  show?: boolean;
  color?: CSSProperties["color"];
  size?: CSSProperties["width"];
}

const DEFAULT_CONFIG = {
  color: "#313638",
  size: "5%",
};

export default function ClockCenter({
  show = true,
  color = DEFAULT_CONFIG.color,
  size = DEFAULT_CONFIG.size,
  ...rest
}: ClockCenterProps) {
  if (!show) return null;

  return (
    <div
      {...rest}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: toCssSize(size),
        height: toCssSize(size),
        backgroundColor: color,
        borderRadius: "9999px",
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}
