import { withDefaults } from "../../core/utils";
import ClockHand, { ClockHandProps } from "./ClockHand";

const DEFAULT_CONFIG = {
  color: "darkred",
  width: "2px",
  length: "39%",
};

export default function ClockSecondHand(props: ClockHandProps) {
  return <ClockHand {...withDefaults(props, DEFAULT_CONFIG)} />;
}
