import { ReactNode } from "react";

interface ClockSectionProps {
  title: string;
  clock: ReactNode;
  /** The groups of controls that customize the clock */
  children: ReactNode;
}

export default function ClockSection(props: ClockSectionProps) {
  const { title, clock, children } = props;

  return (
    <section className="py-12">
      <h2 className="text-center text-3xl font-medium tracking-tight">
        {title}
      </h2>
      <div className="flex overflow-x-auto px-3 py-12">
        <div className="mx-auto">{clock}</div>
      </div>
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {children}
      </div>
    </section>
  );
}
