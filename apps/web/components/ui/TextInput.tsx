import { ComponentProps } from "react";

interface TextInputProps {
  label: string;
}

export default function TextInput(
  props: TextInputProps & ComponentProps<"input">,
) {
  const { label, ...rest } = props;

  return (
    <label className="flex h-9 items-center justify-between gap-3">
      <span>{label}</span>
      <input
        {...rest}
        type="text"
        spellCheck={false}
        className="w-20 rounded-none border-b border-line bg-transparent py-1 text-right font-mono text-xs text-ink outline-none transition-colors hover:border-muted focus:border-accent"
      />
    </label>
  );
}
