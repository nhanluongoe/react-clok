import { ReactNode, useId } from "react";

interface ControlGroupProps {
  title: string;
  /** A switch shown beside the title that shows or hides this part */
  toggle?: ReactNode;
  /** Fade the controls while the part they change is hidden */
  faded?: boolean;
  children: ReactNode;
}

export default function ControlGroup(props: ControlGroupProps) {
  const { title, toggle, faded, children } = props;
  const titleId = useId();

  return (
    <div role="group" aria-labelledby={titleId}>
      <div className="mb-2 flex h-10 items-center justify-between border-b border-line">
        <h3 id={titleId} className="font-medium">
          {title}
        </h3>
        {toggle}
      </div>
      <div
        className={`text-sm text-muted transition-opacity ${faded ? "opacity-40" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}
