import styled from "@emotion/styled";
import { CSSProperties } from "react";
import { styleOptions, toCssSize } from "../../core/utils";

export interface ClockCenterProps {
  show?: boolean;
  color?: CSSProperties["color"];
  size?: CSSProperties["width"];
}

const DEFAULT_CONFIG = {
  color: "#313638",
  size: "5%",
};

const StyledClockCenter = styled("div", styleOptions)<ClockCenterProps>`
  position: absolute;
  width: ${({ size = DEFAULT_CONFIG.size }) => toCssSize(size)};
  height: ${({ size = DEFAULT_CONFIG.size }) => toCssSize(size)};
  background-color: ${({ color = DEFAULT_CONFIG.color }) => color};
  border-radius: 9999px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

export default function ClockCenter({
  show = true,
  ...rest
}: ClockCenterProps) {
  if (!show) return null;

  return <StyledClockCenter {...rest} />;
}
