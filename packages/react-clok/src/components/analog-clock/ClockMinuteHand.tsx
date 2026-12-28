import { withDefaults } from "../../core/utils";
import ClockHand, { ClockHandProps } from "./ClockHand";

const DEFAULT_CONFIG = {
  color: "#313638",
  width: "5px",
  length: "35%",
};

export default function ClockMinuteHand(props: ClockHandProps) {
  return <ClockHand {...withDefaults(props, DEFAULT_CONFIG)} />;
}
