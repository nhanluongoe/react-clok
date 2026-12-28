"use client";

import { KeyboardEvent, useRef, useState } from "react";
import AnalogPlayground from "./AnalogPlayground";
import DigitalPlayground from "./DigitalPlayground";

const TABS = [
  { id: "analog", label: "Analog", Panel: AnalogPlayground },
  { id: "digital", label: "Digital", Panel: DigitalPlayground },
];

export default function Playground() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    // There are two tabs, so both arrows lead to the other one
    const next = 1 - selected;
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      aria-labelledby="playground"
      className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-10 lg:pt-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 border-b border-line">
        <h2
          id="playground"
          className="pb-4 text-3xl font-medium tracking-tight"
        >
          Make your own
        </h2>
        <div role="tablist" aria-labelledby="playground" className="flex gap-8">
          {TABS.map(({ id, label }, index) => (
            <button
              key={id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${id}-tab`}
              aria-controls={`${id}-panel`}
              aria-selected={index === selected}
              tabIndex={index === selected ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={onKeyDown}
              className="-mb-px border-b-2 border-transparent pb-4 text-lg text-muted outline-offset-4 outline-accent transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 aria-selected:border-accent aria-selected:text-ink"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {TABS.map(({ id, Panel }, index) => (
        <div
          key={id}
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab`}
          hidden={index !== selected}
        >
          <Panel />
        </div>
      ))}
    </section>
  );
}
