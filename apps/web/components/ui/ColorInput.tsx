import { ComponentProps } from "react";

interface ColorInputProps {
  label: string;
  /** The current color, shown next to the swatch */
  current: string;
}

export default function ColorInput(
  props: ColorInputProps & ComponentProps<"input">,
) {
  const { label, current, ...rest } = props;

  return (
    <label className="flex h-9 items-center gap-3">
      <span className="mr-auto">{label}</span>
      <input {...rest} type="color" defaultValue={current} className="swatch" />
      <span className="font-mono text-xs text-ink">{current}</span>
    </label>
  );
}
