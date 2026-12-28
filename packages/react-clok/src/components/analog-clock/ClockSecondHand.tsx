import styled from "@emotion/styled";
import { toCssSize } from "../../core/utils";
import ClockHand, { ClockHandProps } from "./ClockHand";

const DEFAULT_CONFIG = {
  color: "darkred",
  width: "2px",
  length: "39%",
};

const StyledClockSecondHand = styled(ClockHand)<ClockHandProps>`
  background-color: ${({ color = DEFAULT_CONFIG.color }) => color};
  height: ${({ width = DEFAULT_CONFIG.width }) => toCssSize(width)};
  width: ${({ length = DEFAULT_CONFIG.length }) => toCssSize(length)};
`;

export default function ClockSecondHand(props: ClockHandProps) {
  return <StyledClockSecondHand {...props} />;
}
