import { ComponentProps, CSSProperties } from "react";

interface SliderInputProps {
  label: string;
  min: number | string;
  max: number | string;
  /** The current value, shown next to the slider */
  current: number;
  unit?: string;
}

export default function SliderInput(
  props: SliderInputProps & ComponentProps<"input">,
) {
  const { label, current, unit = "", min, max, ...rest } = props;
  const fill =
    ((Number(current) - Number(min)) / (Number(max) - Number(min))) * 100;

  return (
    <label className="flex h-9 items-center gap-3">
      <span className="w-12 shrink-0">{label}</span>
      <input
        {...rest}
        type="range"
        min={min}
        max={max}
        defaultValue={current}
        className="slider"
        style={{ "--fill": `${fill}%` } as CSSProperties}
      />
      <span className="w-11 shrink-0 text-right font-mono text-xs tabular-nums text-ink">
        {current}
        {unit}
      </span>
    </label>
  );
}
