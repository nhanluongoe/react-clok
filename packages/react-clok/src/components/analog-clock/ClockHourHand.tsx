import styled from "@emotion/styled";
import { toCssSize } from "../../core/utils";
import ClockHand, { ClockHandProps } from "./ClockHand";

const DEFAULT_CONFIG = {
  color: "#313638",
  width: "10px",
  length: "30%",
};

const StyledClockHourHand = styled(ClockHand)<ClockHandProps>`
  background-color: ${({ color = DEFAULT_CONFIG.color }) => color};
  height: ${({ width = DEFAULT_CONFIG.width }) => toCssSize(width)};
  width: ${({ length = DEFAULT_CONFIG.length }) => toCssSize(length)};
`;

export default function ClockHourHand(props: ClockHandProps) {
  return <StyledClockHourHand {...props} />;
}
