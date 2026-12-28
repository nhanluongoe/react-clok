import { ReactNode } from "react";
import CopyButton from "@/components/ui/CopyButton";

interface WorkspaceProps {
  clock: ReactNode;
  /** The code that renders the clock */
  code: string;
  /** The controls that affect the whole clock */
  options: ReactNode;
  /** The groups of controls that customize the clock */
  children: ReactNode;
  onReset: () => void;
}

/** The clock and its code stay in view next to the controls. */
export default function Workspace(props: WorkspaceProps) {
  const { clock, code, options, children, onReset } = props;

  return (
    <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="top-0 flex flex-col max-lg:contents lg:sticky lg:h-screen lg:max-h-[900px] lg:py-8">
        <div className="sticky top-0 z-10 -mx-6 flex min-h-56 flex-1 overflow-x-auto border-b border-line bg-paper px-6 py-6 lg:static lg:mx-0 lg:border-0 lg:p-0">
          <div className="m-auto">{clock}</div>
        </div>
        <div className="mt-8 rounded-lg bg-night text-sm text-[#b9c5cc] max-lg:order-last">
          <div className="flex items-center justify-between px-5 pt-4">
            <button
              type="button"
              onClick={onReset}
              className="rounded-sm underline decoration-dotted underline-offset-4 outline-offset-4 outline-current hover:decoration-solid focus-visible:outline focus-visible:outline-2"
            >
              Reset
            </button>
            <CopyButton label="this clock" text={code} />
          </div>
          <pre
            tabIndex={0}
            aria-label="Code of this clock"
            className="max-h-60 overflow-auto lg:[@media(max-height:850px)]:max-h-36 rounded-b-lg px-5 pb-5 pt-3 font-mono text-[13px] leading-relaxed text-paper outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <code>{code}</code>
          </pre>
        </div>
      </div>
      <div className="py-8">
        <div className="mb-8 text-sm text-muted">{options}</div>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-1">
          {children}
        </div>
      </div>
    </div>
  );
}
