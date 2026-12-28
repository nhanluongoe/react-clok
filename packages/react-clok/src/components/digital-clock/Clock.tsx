import styled from "@emotion/styled";
import useTime, { TimeOptions } from "../../core/use-time";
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
  hourSegment?: Omit<ClockDigitProps, "number" | "show">;
  minuteSegment?: Omit<ClockDigitProps, "number" | "show">;
  secondSegment?: Omit<ClockDigitProps, "number"> & { show?: boolean };
  separator?: ClockSeparatorProps;
  /** The AM or PM of a 12-hour clock. */
  period?: ClockPeriodProps;
}

const Time = styled.time`
  display: block;
`;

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
      frame,
      hourSegment,
      minuteSegment,
      secondSegment,
      separator,
      period,
      ...rest
    },
    ref,
  ) {
    const time = useTime({ timeZone, value });
    const showSecond = secondSegment?.show ?? true;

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
          <Separator {...separator} />

          <Digit
            data-testid="clock-second-digit"
            number={secondDigits[0]}
            {...secondSegment}
          />
          <Digit
            data-testid="clock-second-digit"
            number={secondDigits[1]}
            {...secondSegment}
          />
        </>
      );
    }

    return (
      <Time {...rest} ref={ref} dateTime={time?.date.toISOString()}>
        {time && (
          <VisuallyHidden>
            {hour12 ? `${label} ${toPeriod(time.hour)}` : label}
          </VisuallyHidden>
        )}
        <ClockFrame {...frame}>
          <Digit
            data-testid="clock-hour-digit"
            number={hourDigits[0]}
            {...hourSegment}
          />
          <Digit
            data-testid="clock-hour-digit"
            number={hourDigits[1]}
            {...hourSegment}
          />

          <Separator {...separator} />

          <Digit
            data-testid="clock-minute-digit"
            number={minuteDigits[0]}
            {...minuteSegment}
          />
          <Digit
            data-testid="clock-minute-digit"
            number={minuteDigits[1]}
            {...minuteSegment}
          />

          {renderSecondSegment()}

          {hour12 && <Period {...period} hour={time?.hour} />}
        </ClockFrame>
      </Time>
    );
  },
);

export default DigitalClock;
