import useTime, { TimeOptions } from "../../core/use-time";
import { withDefaults } from "../../core/utils";
import VisuallyHidden from "../../core/VisuallyHidden";
import Digit, { ClockDigitProps } from "./ClockDigit";
import Separator, { ClockSeparatorProps } from "./ClockSeparator";
import ClockFrame from "./ClockFrame";
import Period, { ClockPeriodProps, toPeriod } from "./ClockPeriod";
import { forwardRef, HTMLAttributes } from "react";

export interface DigitalClockProps
  extends TimeOptions,
    Omit<
      HTMLAttributes<HTMLTimeElement>,
      "children" | "dangerouslySetInnerHTML"
    > {
  /** Show a 12-hour clock with AM or PM. */
  hour12?: boolean;
  frame?: Omit<HTMLAttributes<HTMLDivElement>, "display" | "align-items">;
  /** The color of every part that doesn't have its own color. */
  color?: string;
  /** Shared by the hours, minutes and seconds, which can override it. */
  segment?: Omit<ClockDigitProps, "number">;
  hourSegment?: Omit<ClockDigitProps, "number" | "show">;
  minuteSegment?: Omit<ClockDigitProps, "number" | "show">;
  secondSegment?: Omit<ClockDigitProps, "number"> & { show?: boolean };
  separator?: ClockSeparatorProps;
  /** The AM or PM of a 12-hour clock. */
  period?: ClockPeriodProps;
}

/** The two digits of a value, or blank digits while the time is unknown. */
function toDigits(value?: number) {
  if (value === undefined) return [undefined, undefined];

  return [Math.floor(value / 10), value % 10];
}

function toHour12(hour?: number) {
  return hour === undefined ? undefined : hour % 12 || 12;
}

const DigitalClock = forwardRef<HTMLTimeElement, DigitalClockProps>(
  function DigitalClock(
    {
      timeZone,
      value,
      hour12 = false,
      color,
      frame,
      segment,
      hourSegment,
      minuteSegment,
      secondSegment,
      separator,
      period,
      style,
      ...rest
    },
    ref,
  ) {
    const time = useTime({ timeZone, value });

    const segmentProps = withDefaults(segment, { color });
    const hourProps = withDefaults(hourSegment, segmentProps);
    const minuteProps = withDefaults(minuteSegment, segmentProps);
    const { show: showSecond = true, ...secondProps } = withDefaults(
      secondSegment,
      segmentProps,
    );
    const separatorProps = withDefaults(separator, { color });

    const hourDigits = toDigits(hour12 ? toHour12(time?.hour) : time?.hour);
    const minuteDigits = toDigits(time?.minute);
    const secondDigits = toDigits(time?.second);

    // The digits are drawn with borders, so screen readers need the time as text
    const label = [
      hourDigits,
      minuteDigits,
      ...(showSecond ? [secondDigits] : []),
    ]
      .map((digits) => digits.join(""))
      .join(":");

    function renderSecondSegment() {
      if (!showSecond) return null;

      return (
        <>
          <Separator {...separatorProps} />

          <Digit
            data-testid="clock-second-digit"
            number={secondDigits[0]}
            {...secondProps}
          />
          <Digit
            data-testid="clock-second-digit"
            number={secondDigits[1]}
            {...secondProps}
          />
        </>
      );
    }

    return (
      <time
        {...rest}
        ref={ref}
        dateTime={time?.date.toISOString()}
        style={{ display: "block", ...style }}
      >
        {time && (
          <VisuallyHidden>
            {hour12 ? `${label} ${toPeriod(time.hour)}` : label}
          </VisuallyHidden>
        )}
        <ClockFrame {...frame}>
          <Digit
            data-testid="clock-hour-digit"
            number={hourDigits[0]}
            {...hourProps}
          />
          <Digit
            data-testid="clock-hour-digit"
            number={hourDigits[1]}
            {...hourProps}
          />

          <Separator {...separatorProps} />

          <Digit
            data-testid="clock-minute-digit"
            number={minuteDigits[0]}
            {...minuteProps}
          />
          <Digit
            data-testid="clock-minute-digit"
            number={minuteDigits[1]}
            {...minuteProps}
          />

          {renderSecondSegment()}

          {hour12 && (
            <Period {...withDefaults(period, { color })} hour={time?.hour} />
          )}
        </ClockFrame>
      </time>
    );
  },
);

export default DigitalClock;
