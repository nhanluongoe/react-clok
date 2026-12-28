import { HTMLAttributes } from "react";

export default function ClockFrame({
  style,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      style={{ display: "flex", alignItems: "center", ...style }}
    />
  );
}
