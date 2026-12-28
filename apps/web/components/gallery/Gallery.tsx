import { AnalogClock, DigitalClock } from "react-clok";
import CopyButton from "@/components/ui/CopyButton";
import toJsx from "@/lib/to-jsx";
import { Variant, VARIANTS } from "./variants";

type Theme = "light" | "dark";

/** The same clocks in the same places on a light and a dark surface. */
export default function Gallery() {
  return (
    <section aria-labelledby="gallery" className="split -mt-px">
      <div className="mx-auto grid max-w-7xl grid-cols-2">
        <div className="px-4 pt-10 sm:px-6 lg:px-10 lg:pt-16">
          <h2
            id="gallery"
            className="text-balance text-xl font-medium tracking-tight sm:text-3xl"
          >
            Same props, any look
          </h2>
        </div>
        <p className="px-4 pt-10 text-sm text-[#b9c5cc] sm:px-6 sm:text-base lg:px-14 lg:pt-16">
          Ten starting points, each for light and dark pages. Copy one and make
          it yours.
        </p>
        <Surface theme="light" />
        <Surface theme="dark" />
      </div>
    </section>
  );
}

function Surface({ theme }: { theme: Theme }) {
  return (
    <div
      role="group"
      aria-label={theme === "light" ? "Light" : "Dark"}
      className={`grid content-start gap-y-12 py-12 lg:grid-cols-2 lg:gap-y-16 lg:py-16 ${theme === "light" ? "text-muted" : "text-[#9fadb5]"}`}
    >
      {VARIANTS.map((variant) => (
        <Item key={variant.name} variant={variant} theme={theme} />
      ))}
    </div>
  );
}

function Item({ variant, theme }: { variant: Variant; theme: Theme }) {
  const component = variant.type === "analog" ? "AnalogClock" : "DigitalClock";

  return (
    <figure className="flex flex-col items-center gap-5">
      <div
        className={`flex items-center max-sm:[zoom:0.7] ${variant.type === "digital" ? "min-h-[72px]" : ""}`}
      >
        {variant.type === "analog" ? (
          <AnalogClock {...variant[theme]} />
        ) : (
          <DigitalClock {...variant[theme]} />
        )}
      </div>
      <figcaption className="flex flex-col items-center gap-0.5 text-sm">
        <span
          className={`font-medium ${theme === "light" ? "text-ink" : "text-paper"}`}
        >
          {variant.name}
        </span>
        <CopyButton
          label={`${variant.name}, ${theme}`}
          text={toJsx(component, variant[theme])}
        />
      </figcaption>
    </figure>
  );
}
