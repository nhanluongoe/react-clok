import { ComponentProps } from "react";

interface CheckBoxInputProps {
  label: string;
  /** Keep the label for screen readers only */
  hideLabel?: boolean;
}

export default function CheckBoxInput(
  props: CheckBoxInputProps & ComponentProps<"input">,
) {
  const { label, hideLabel, ...rest } = props;

  return (
    <label className="flex h-9 items-center justify-between gap-3">
      <span className={hideLabel ? "sr-only" : undefined}>{label}</span>
      <input {...rest} type="checkbox" role="switch" className="switch" />
    </label>
  );
}
