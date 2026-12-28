import styled from "@emotion/styled";
import { toCssSize } from "../../core/utils";
import ClockHand, { ClockHandProps } from "./ClockHand";

const DEFAULT_CONFIG = {
  color: "#313638",
  width: "8px",
  length: "40%",
};

const StyledClockMinuteHand = styled(ClockHand)<ClockHandProps>`
  background-color: ${({ color = DEFAULT_CONFIG.color }) => color};
  height: ${({ width = DEFAULT_CONFIG.width }) => toCssSize(width)};
  width: ${({ length = DEFAULT_CONFIG.length }) => toCssSize(length)};
`;

export default function ClockMinuteHand(props: ClockHandProps) {
  return <StyledClockMinuteHand {...props} />;
}
