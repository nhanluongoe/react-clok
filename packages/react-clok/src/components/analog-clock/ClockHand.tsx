import styled from "@emotion/styled";
import { CSSProperties } from "react";
const StyledClockHand = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: 0 0;
  border-radius: 16px;
`;

export interface ClockHandProps {
  deg: number;
  show?: boolean;
  length?: CSSProperties["height"];
  width?: CSSProperties["width"];
  color?: CSSProperties["color"];
}

export default function ClockHand({
  className,
  deg,
  show = true,
}: { className?: string } & ClockHandProps) {
  if (!show) return null;

  // The angle changes on every tick, so it is an inline style. In the styled
  // CSS, each new angle would add another rule to the page.
  return (
    <StyledClockHand
      className={className}
      style={{ transform: `rotate(${deg - 90}deg) translateY(-50%)` }}
    />
  );
}
