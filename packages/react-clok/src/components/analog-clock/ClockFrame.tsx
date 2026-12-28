import styled from "@emotion/styled";
import { CSSProperties, ReactNode } from "react";
import { styleOptions, toCssSize } from "../../core/utils";

export interface ClockFrameProps {
  children?: ReactNode;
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

const StyledClockFrame = styled("div", styleOptions)<ClockFrameProps>`
  position: relative;
  border-radius: 9999px;
  border: ${({ width = DEFAULT_CONFIG.width, color = DEFAULT_CONFIG.color }) =>
    `${toCssSize(width)} solid ${color}`};
  width: ${({ size = DEFAULT_CONFIG.size }) => toCssSize(size)};
  height: ${({ size = DEFAULT_CONFIG.size }) => toCssSize(size)};
  box-shadow: ${({ boxShadow = DEFAULT_CONFIG.boxShadow }) => boxShadow};
`;

export default function ClockFrame(props: ClockFrameProps) {
  const { children, ...rest } = props;

  return <StyledClockFrame {...rest}>{children}</StyledClockFrame>;
}
