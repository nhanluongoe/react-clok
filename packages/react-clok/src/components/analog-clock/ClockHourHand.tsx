import { withDefaults } from "../../core/utils";
import ClockHand, { ClockHandProps } from "./ClockHand";

const DEFAULT_CONFIG = {
  color: "#313638",
  width: "5px",
  length: "24%",
};

export default function ClockHourHand(props: ClockHandProps) {
  return <ClockHand {...withDefaults(props, DEFAULT_CONFIG)} />;
}
