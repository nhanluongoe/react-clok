import styled from "@emotion/styled";
import { forwardRef, HTMLAttributes } from "react";
import useTime, { TimeOptions } from "../../core/use-time";
import { isPercentage } from "../../core/utils";
import VisuallyHidden from "../../core/VisuallyHidden";
import ClockCenter, { ClockCenterProps } from "./ClockCenter";
import ClockFrame, { ClockFrameProps } from "./ClockFrame";
import { ClockHandProps } from "./ClockHand";
import ClockHourHand from "./ClockHourHand";
import ClockMark, { ClockMarkProps } from "./ClockMark";
import ClockMinuteHand from "./ClockMinuteHand";
import ClockSecondHand from "./ClockSecondHand";

export interface ClockProps
  extends TimeOptions,
    Omit<
      HTMLAttributes<HTMLTimeElement>,
      "children" | "dangerouslySetInnerHTML"
    > {
  locale?: string;
  frame?: ClockFrameProps;
  hourHand?: Omit<ClockHandProps, "deg">;
  minuteHand?: Omit<ClockHandProps, "deg">;
  secondHand?: Omit<ClockHandProps, "deg">;
  center?: ClockCenterProps;
  mark?: ClockMarkProps & { locale?: string };
}

// A percentage size is relative to this element, so it has to fill its parent
const Time = styled("time", {
  shouldForwardProp: (prop) => prop !== "fill",
})`
  display: block;
  position: relative;
  width: ${({ fill }: { fill: boolean }) => (fill ? "auto" : "fit-content")};
  height: 100%;
`;

const Clock = forwardRef<HTMLTimeElement, ClockProps>(function Clock(
  {
    timeZone,
    value,
    locale,
    frame,
    hourHand,
    minuteHand,
    secondHand,
    center,
    mark,
    ...rest
  },
  ref,
) {
  const time = useTime({ timeZone, value });
  const clockLocale = mark?.locale ?? locale;

  return (
    <Time
      {...rest}
      ref={ref}
      dateTime={time?.date.toISOString()}
      fill={isPercentage(frame?.size)}
    >
      {time && (
        // The server and the browser can format the same time differently
        <VisuallyHidden suppressHydrationWarning>
          {time.date.toLocaleTimeString(clockLocale ?? "en-US", { timeZone })}
        </VisuallyHidden>
      )}
      <ClockFrame {...frame} aria-hidden>
        {time && (
          <>
            <ClockHourHand deg={time.hourDeg} {...hourHand} />
            <ClockMinuteHand deg={time.minuteDeg} {...minuteHand} />
            <ClockSecondHand deg={time.secondDeg} {...secondHand} />
          </>
        )}
        <ClockMark {...mark} locale={clockLocale} />
        <ClockCenter {...center} />
      </ClockFrame>
    </Time>
  );
});

export default Clock;
