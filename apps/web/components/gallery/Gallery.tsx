// Emotion moves the styles of server-rendered clocks when it loads. Inside a
// client component that happens before React hydrates the clocks. In a server
// component it happens during hydration, which fails.
"use client";

import { AnalogClock, DigitalClock } from "react-clok";
import CopyButton from "./CopyButton";
import toJsx from "./to-jsx";
import { Variant, VARIANTS } from "./variants";

type Theme = "light" | "dark";

/** The same clocks in the same places on a light and a dark surface. */
export default function Gallery() {
  return (
    <section aria-labelledby="gallery" className="py-12">
      <h2
        id="gallery"
        className="text-center text-3xl font-medium tracking-tight"
      >
        Gallery
      </h2>
      <p className="mx-auto mt-3 text-balance px-6 text-center text-muted">
        Every clock here uses only the props of the two components.
      </p>
      <div className="mt-10 grid grid-cols-2">
        <Surface theme="light" className="justify-end bg-paper text-muted" />
        <Surface theme="dark" className="bg-night text-[#9fadb5]" />
      </div>
    </section>
  );
}

function Surface({ theme, className }: { theme: Theme; className: string }) {
  return (
    <div
      role="group"
      aria-label={theme === "light" ? "Light" : "Dark"}
      className={`flex ${className}`}
    >
      <div className="grid w-full max-w-xl content-start gap-y-12 py-12 lg:grid-cols-2">
        {VARIANTS.map((variant) => (
          <Item key={variant.name} variant={variant} theme={theme} />
        ))}
      </div>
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
          code={toJsx(component, variant[theme])}
        />
      </figcaption>
    </figure>
  );
}
