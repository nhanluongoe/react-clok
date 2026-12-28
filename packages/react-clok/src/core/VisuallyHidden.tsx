import { CSSProperties, HTMLAttributes } from "react";

const STYLE: CSSProperties = {
  position: "absolute",
  width: "1px",
  height: "1px",
  margin: "-1px",
  padding: 0,
  border: 0,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
};

/** Text that only screen readers can perceive. */
export default function VisuallyHidden(props: HTMLAttributes<HTMLSpanElement>) {
  return <span {...props} style={STYLE} />;
}
