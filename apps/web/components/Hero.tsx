import { AnalogClock, AnalogClockProps } from "react-clok";
import CopyButton from "./ui/CopyButton";

const INSTALL = "npm install react-clok";

// Lengths in cqw are relative to the frame, so the clock scales as a whole
const clock = (ink: string, face: string): AnalogClockProps => ({
  color: ink,
  frame: { size: "100%", width: 0, background: face, boxShadow: "none" },
  hourHand: { length: "24%", width: "2.6cqw" },
  minuteHand: { length: "37%", width: "1.7cqw" },
  secondHand: { length: "41%", width: "0.7cqw", color: "#e8372c" },
  center: { size: "5.5%", color: "#e8372c" },
  mark: {
    primaryMark: { width: "0.9cqw" },
    secondaryMark: { width: "0.35cqw" },
    number: { fontWeight: 500 },
  },
});

export default function Hero() {
  return (
    <section className="split-lg relative">
      <div className="mx-auto grid max-w-7xl items-center gap-x-10 px-6 pt-28 lg:min-h-[min(100svh,820px)] lg:grid-cols-[1fr_auto_1fr] lg:px-10 lg:py-24 xl:gap-x-14">
        <h1 className="max-w-md text-balance text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:max-w-none lg:text-[2.75rem] xl:text-5xl">
          Analog and digital clocks for React
        </h1>
        <div className="split -mx-6 mt-10 px-6 py-14 max-lg:order-last lg:m-0 lg:bg-none lg:p-0">
          <SplitClock />
        </div>
        <div className="mt-5 max-w-md lg:mt-0 lg:text-[#b9c5cc]">
          <p className="text-balance text-lg leading-relaxed text-muted lg:text-inherit">
            Every hand, mark and digit is yours to style. 3.3 KB, with no
            dependencies.
          </p>
          <div className="mt-6 flex items-center justify-between gap-4 border-y border-line py-3 text-sm lg:border-white/20">
            <code className="whitespace-nowrap font-mono text-ink lg:max-xl:text-[13px] lg:text-paper">
              {INSTALL}
            </code>
            <CopyButton label="the install command" text={INSTALL}>
              Copy
            </CopyButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One clock on two surfaces: each half has the colors of the other side. */
function SplitClock() {
  return (
    <div className="relative mx-auto aspect-square w-[min(76vw,340px)] lg:w-[min(58svh,38vw,500px)]">
      <div className="absolute inset-0 [clip-path:inset(0_50%_0_0)]">
        <AnalogClock {...clock("#f1faff", "#171b1e")} />
      </div>
      <div
        className="absolute inset-0 [clip-path:inset(0_0_0_50%)]"
        aria-hidden
      >
        <AnalogClock {...clock("#171b1e", "#f1faff")} />
      </div>
    </div>
  );
}
