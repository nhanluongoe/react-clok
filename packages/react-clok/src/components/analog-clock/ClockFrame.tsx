import styled from "@emotion/styled";
import { CSSProperties, ReactNode } from "react";
import { isPercentage, styleOptions, toCssSize } from "../../core/utils";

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
 * Without a width, the border scales with the clock. A size that can't be used
 * in this calc, such as a percentage, falls back to the default width.
 */
function borderStyle({
  width,
  color = DEFAULT_CONFIG.color,
  size = DEFAULT_CONFIG.size,
}: ClockFrameProps) {
  if (width !== undefined) {
    return `border: ${toCssSize(width)} solid ${color};`;
  }

  return `
    border: ${DEFAULT_CONFIG.width} solid ${color};
    border-width: calc(${toCssSize(size)} * ${BORDER_RATIO});
  `;
}

/** A percentage height needs a parent with a height, so follow the width. */
function heightStyle({ size = DEFAULT_CONFIG.size }: ClockFrameProps) {
  return isPercentage(size)
    ? "aspect-ratio: 1;"
    : `height: ${toCssSize(size)};`;
}

// The frame is a container so that the numbers can scale with its size
const StyledClockFrame = styled("div", styleOptions)<ClockFrameProps>`
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  border-radius: 9999px;
  ${borderStyle}
  width: ${({ size = DEFAULT_CONFIG.size }) => toCssSize(size)};
  ${heightStyle}
  ${({ background }) =>
    background !== undefined && `background: ${background};`}
  box-shadow: ${({ boxShadow = DEFAULT_CONFIG.boxShadow }) => boxShadow};
`;

export default function ClockFrame(props: ClockFrameProps) {
  const { children, ...rest } = props;

  return <StyledClockFrame {...rest}>{children}</StyledClockFrame>;
}
