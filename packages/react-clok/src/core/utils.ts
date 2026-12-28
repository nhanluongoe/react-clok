export function convertToRadians(deg: number) {
  return (deg * Math.PI) / 180;
}

export function classNames(...classnames: string[]): string {
  return classnames.filter(Boolean).join(" ");
}

/** Numbers are treated as pixels, the same way React handles inline styles. */
export function toCssSize(value: string | number): string {
  return typeof value === "number" ? `${value}px` : value;
}

export function isPercentage(value?: string | number): boolean {
  return typeof value === "string" && value.includes("%");
}

/** Fills in the props that are missing or undefined. */
export function withDefaults<T extends object>(
  props: T | undefined,
  defaults: Partial<T>,
): T {
  const passed = Object.entries(props ?? {}).filter(
    ([, value]) => value !== undefined,
  );

  return { ...defaults, ...Object.fromEntries(passed) } as T;
}
