import styled from "@emotion/styled";
import useTime from "../../core/use-time";
import VisuallyHidden from "../../core/VisuallyHidden";
import ClockCenter, { ClockCenterProps } from "./ClockCenter";
import ClockFrame, { ClockFrameProps } from "./ClockFrame";
import { ClockHandProps } from "./ClockHand";
import ClockHourHand from "./ClockHourHand";
import ClockMark, { ClockMarkProps } from "./ClockMark";
import ClockMinuteHand from "./ClockMinuteHand";
import ClockSecondHand from "./ClockSecondHand";

interface ClockProps {
  locale?: string;
  frame?: ClockFrameProps;
  hourHand?: Omit<ClockHandProps, "deg">;
  minuteHand?: Omit<ClockHandProps, "deg">;
  secondHand?: Omit<ClockHandProps, "deg">;
  center?: ClockCenterProps;
  mark?: ClockMarkProps & { locale?: string };
}

const Time = styled.time`
  display: block;
  position: relative;
  width: fit-content;
  height: 100%;
`;

export default function Clock(props: ClockProps) {
  const time = useTime();
  const { frame, hourHand, minuteHand, secondHand, center, mark, locale } =
    props;
  const clockLocale = mark?.locale ?? locale;

  return (
    <Time dateTime={time?.now.toISOString()}>
      {time && (
        <VisuallyHidden>
          {time.now.toLocaleTimeString(clockLocale ?? "en-US")}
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
}
