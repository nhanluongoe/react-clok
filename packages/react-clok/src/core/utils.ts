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

const STYLE_PROPS = new Set([
  "boxShadow",
  "color",
  "deg",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "gap",
  "number",
  "show",
  "size",
  "width",
]);

/** Emotion options that keep styling props from being rendered as HTML attributes. */
export const styleOptions = {
  shouldForwardProp: (prop: string) => !STYLE_PROPS.has(prop),
};
