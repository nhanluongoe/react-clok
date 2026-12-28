import useTime from "../../core/use-time";
import VisuallyHidden from "../../core/VisuallyHidden";
import Digit, { ClockDigitProps } from "./ClockDigit";
import Separator, { ClockSeparatorProps } from "./ClockSeparator";
import ClockFrame from "./ClockFrame";
import { HTMLAttributes } from "react";

interface DigitalClockProps {
  frame?: Omit<HTMLAttributes<HTMLDivElement>, "display" | "align-items">;
  hourSegment?: Omit<ClockDigitProps, "number" | "show">;
  minuteSegment?: Omit<ClockDigitProps, "number" | "show">;
  secondSegment?: Omit<ClockDigitProps, "number"> & { show?: boolean };
  separator?: ClockSeparatorProps;
}

/** The two digits of a value, or blank digits while the time is unknown. */
function toDigits(value?: number) {
  if (value === undefined) return [undefined, undefined];

  return [Math.floor(value / 10), value % 10];
}

export default function DigitalClock(props: DigitalClockProps) {
  const { hourSegment, minuteSegment, secondSegment, separator, frame } = props;

  const time = useTime();
  const showSecond = secondSegment?.show ?? true;

  const hourDigits = toDigits(time?.hour);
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
    <time dateTime={time?.now.toISOString()}>
      {time && <VisuallyHidden>{label}</VisuallyHidden>}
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
      </ClockFrame>
    </time>
  );
}
