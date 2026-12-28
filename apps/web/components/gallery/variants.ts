import type { AnalogClockProps, DigitalClockProps } from "react-clok";

export type Variant = { name: string } & (
  | { type: "analog"; light: AnalogClockProps; dark: AnalogClockProps }
  | { type: "digital"; light: DigitalClockProps; dark: DigitalClockProps }
);

/** A quiet desk clock with one bright accent. */
const studio = (c: {
  ink: string;
  face: string;
  rim: string;
  tick: string;
  accent: string;
  shadow: string;
}): AnalogClockProps => ({
  color: c.ink,
  frame: {
    size: 200,
    width: 1,
    color: c.rim,
    background: c.face,
    boxShadow: c.shadow,
  },
  hourHand: { length: "25%", width: 6 },
  minuteHand: { length: "36%", width: 4 },
  secondHand: { length: "41%", width: 2, color: c.accent },
  center: { size: "7%", color: c.accent },
  mark: {
    primaryMark: { width: 2 },
    secondaryMark: { width: 1, color: c.tick },
    number: { fontSize: 15, fontWeight: 500 },
  },
});

/** Made to be read from the far end of a platform. */
const station = (c: {
  ink: string;
  face: string;
  rim: string;
  accent: string;
}): AnalogClockProps => ({
  color: c.ink,
  frame: {
    size: 200,
    width: 5,
    color: c.rim,
    background: c.face,
    boxShadow: "0 10px 24px -8px rgba(0, 0, 0, 0.35)",
  },
  hourHand: { length: "29%", width: 11 },
  minuteHand: { length: "43%", width: 8 },
  secondHand: { length: "38%", width: 3, color: c.accent },
  center: { size: "7%", color: c.accent },
  mark: {
    primaryMark: { width: 7 },
    secondaryMark: { width: 2 },
    number: { show: false },
  },
});

/** Shaped by shadows, in the color of the surface it sits on. */
const soft = (c: {
  surface: string;
  highlight: string;
  shade: string;
  hour: string;
  minute: string;
  mark: string;
}): AnalogClockProps => ({
  frame: {
    size: 200,
    width: 0,
    background: c.surface,
    boxShadow: `-8px -8px 18px ${c.highlight}, 8px 8px 18px ${c.shade}`,
  },
  hourHand: { length: "22%", width: 10, color: c.hour },
  minuteHand: { length: "33%", width: 10, color: c.minute },
  secondHand: { show: false },
  center: { show: false },
  mark: {
    primaryMark: { width: 4, color: c.mark },
    secondaryMark: { show: false },
    number: { show: false },
  },
});

/** The sky at dawn, and at dusk. */
const horizon = (c: {
  sky: string;
  ink: string;
  accent: string;
  glow: string;
}): AnalogClockProps => ({
  color: c.ink,
  frame: {
    size: 200,
    width: 0,
    background: c.sky,
    boxShadow: `0 16px 32px -12px ${c.glow}`,
  },
  hourHand: { length: "24%", width: 4 },
  minuteHand: { length: "37%", width: 3 },
  secondHand: { length: "40%", width: 1, color: c.accent },
  center: { size: "5%" },
  mark: {
    primaryMark: { width: 1 },
    secondaryMark: { show: false },
    number: { show: false },
  },
});

/** Eastern Arabic numerals on a brass-rimmed dial. */
const cairo = (c: {
  ink: string;
  face: string;
  brass: string;
  accent: string;
}): AnalogClockProps => ({
  locale: "ar-EG",
  color: c.ink,
  frame: {
    size: 200,
    width: 4,
    color: c.brass,
    background: c.face,
    boxShadow: "0 10px 24px -8px rgba(40, 25, 0, 0.45)",
  },
  hourHand: { length: "23%", width: 5 },
  minuteHand: { length: "33%", width: 4 },
  secondHand: { length: "38%", width: 1, color: c.accent },
  center: { size: "6%", color: c.brass },
  mark: {
    primaryMark: { width: 3, color: c.brass },
    secondaryMark: { width: 1, color: c.brass },
    number: { fontSize: 18, fontWeight: 700 },
  },
});

/** As little clock as possible. */
const line = (c: { ink: string; accent: string }): AnalogClockProps => ({
  color: c.ink,
  frame: { size: 200, width: 0, boxShadow: "none" },
  hourHand: { length: "26%", width: 2 },
  minuteHand: { length: "40%", width: 2 },
  secondHand: { length: "44%", width: 1, color: c.accent },
  center: { size: "3%" },
  mark: {
    primaryMark: { width: 1 },
    secondaryMark: { show: false },
    number: { show: false },
  },
});

/** Glass tubes, lit up. */
const neon = (c: {
  tube: string;
  dots: string;
  filter: string;
}): DigitalClockProps => ({
  color: c.tube,
  segment: { size: 25, width: 3, gap: 4 },
  separator: { size: 4, gap: 10, color: c.dots },
  style: { width: "fit-content", filter: c.filter },
});

/** The display of a pocket calculator. */
const pocket = (c: {
  ink: string;
  screen: string;
  shade: string;
}): DigitalClockProps => ({
  color: c.ink,
  segment: { size: 20, width: 4, gap: 3 },
  secondSegment: { size: 14, width: 3 },
  separator: { size: 4, gap: 8 },
  style: {
    width: "fit-content",
    padding: "16px 14px",
    borderRadius: 10,
    background: c.screen,
    boxShadow: `inset 0 2px 6px ${c.shade}`,
  },
});

/** Thin strokes, with small seconds. */
const slim = (c: { ink: string; accent: string }): DigitalClockProps => ({
  hour12: true,
  color: c.ink,
  segment: { size: 28, width: 2, gap: 4 },
  secondSegment: { size: 13, width: 2, gap: 3, color: c.accent },
  separator: { size: 3, gap: 8 },
  period: { fontSize: 12, fontWeight: 500, gap: 4 },
  style: { width: "fit-content" },
});

/** All stroke and hardly any space. */
const block = (c: { ink: string; dots: string }): DigitalClockProps => ({
  color: c.ink,
  segment: { size: 24, width: 8, gap: 2 },
  separator: { size: 7, gap: 7, color: c.dots },
  style: { width: "fit-content" },
});

export const VARIANTS: Variant[] = [
  {
    name: "Studio",
    type: "analog",
    light: studio({
      ink: "#1d2124",
      face: "#ffffff",
      rim: "#dbe5ea",
      tick: "#9aa7ae",
      accent: "#f0b400",
      shadow: "0 14px 30px -10px rgba(49, 54, 56, 0.35)",
    }),
    dark: studio({
      ink: "#f3f6f7",
      face: "#24292d",
      rim: "#3a4146",
      tick: "#6d777d",
      accent: "#ffc526",
      shadow: "0 14px 30px -10px rgba(0, 0, 0, 0.7)",
    }),
  },
  {
    name: "Station",
    type: "analog",
    light: station({
      ink: "#14171a",
      face: "#ffffff",
      rim: "#a3aeb4",
      accent: "#d9252a",
    }),
    dark: station({
      ink: "#f3f6f7",
      face: "#0b0d0e",
      rim: "#566067",
      accent: "#ff4346",
    }),
  },
  {
    name: "Soft",
    type: "analog",
    light: soft({
      surface: "#f1faff",
      highlight: "#ffffff",
      shade: "#c5d6e0",
      hour: "#6d8696",
      minute: "#f0826a",
      mark: "#bfd0da",
    }),
    dark: soft({
      surface: "#171b1e",
      highlight: "#23292d",
      shade: "#0a0c0d",
      hour: "#9db3c0",
      minute: "#f5917b",
      mark: "#3b454b",
    }),
  },
  {
    name: "Horizon",
    type: "analog",
    light: horizon({
      sky: "linear-gradient(#93c9ef, #fbdcc4 62%, #f7b096)",
      ink: "#233a5e",
      accent: "#d4502f",
      glow: "rgba(217, 122, 92, 0.6)",
    }),
    dark: horizon({
      sky: "linear-gradient(#0c1233, #35306f 55%, #a4517f)",
      ink: "#ffffff",
      accent: "#ffcf8f",
      glow: "rgba(150, 80, 150, 0.6)",
    }),
  },
  {
    name: "Cairo",
    type: "analog",
    light: cairo({
      ink: "#4a3412",
      face: "#fdf6e6",
      brass: "#b98a3c",
      accent: "#b3482a",
    }),
    dark: cairo({
      ink: "#f0dfb5",
      face: "#12352e",
      brass: "#d0a159",
      accent: "#f08a63",
    }),
  },
  {
    name: "Line",
    type: "analog",
    light: line({ ink: "#313638", accent: "#d9252a" }),
    dark: line({ ink: "#e6eef2", accent: "#ff5a52" }),
  },
  {
    name: "Neon",
    type: "digital",
    light: neon({
      tube: "#e0197d",
      dots: "#0e8fb3",
      filter: "drop-shadow(0 6px 8px rgba(224, 25, 125, 0.35))",
    }),
    dark: neon({
      tube: "#ff6db4",
      dots: "#6fe9ff",
      filter: "drop-shadow(0 0 3px #ff2f93) drop-shadow(0 0 14px #ff2f93)",
    }),
  },
  {
    name: "Pocket",
    type: "digital",
    light: pocket({
      ink: "#2a3324",
      screen: "#c4cfb4",
      shade: "rgba(42, 51, 36, 0.4)",
    }),
    dark: pocket({
      ink: "#86f2c6",
      screen: "#0e2820",
      shade: "rgba(0, 0, 0, 0.6)",
    }),
  },
  {
    name: "Slim",
    type: "digital",
    light: slim({ ink: "#313638", accent: "#d9252a" }),
    dark: slim({ ink: "#e6eef2", accent: "#ff5a52" }),
  },
  {
    name: "Block",
    type: "digital",
    light: block({ ink: "#1f3fd1", dots: "#f0826a" }),
    dark: block({ ink: "#ff8a3d", dots: "#f3f6f7" }),
  },
];
