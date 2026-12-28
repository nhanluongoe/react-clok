import styled from "@emotion/styled";
import { forwardRef, HTMLAttributes } from "react";
import useTime, { TimeOptions } from "../../core/use-time";
import { isPercentage, withDefaults } from "../../core/utils";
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
  /** The color of every part that doesn't have its own color. */
  color?: string;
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
    color,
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
          {time.date.toLocaleTimeString(clockLocale ?? "en-US", {
            timeZone,
            // Leave out the seconds when their hand is hidden
            ...(secondHand?.show === false && { timeStyle: "short" }),
          })}
        </VisuallyHidden>
      )}
      <ClockFrame {...withDefaults(frame, { color })} aria-hidden>
        {time && (
          <>
            <ClockHourHand
              deg={time.hourDeg}
              {...withDefaults(hourHand, { color })}
            />
            <ClockMinuteHand
              deg={time.minuteDeg}
              {...withDefaults(minuteHand, { color })}
            />
            <ClockSecondHand
              deg={time.secondDeg}
              {...withDefaults(secondHand, { color })}
            />
          </>
        )}
        <ClockMark
          number={withDefaults(mark?.number, { color })}
          primaryMark={withDefaults(mark?.primaryMark, { color })}
          secondaryMark={withDefaults(mark?.secondaryMark, { color })}
          locale={clockLocale}
        />
        <ClockCenter {...withDefaults(center, { color })} />
      </ClockFrame>
    </Time>
  );
});

export default Clock;
