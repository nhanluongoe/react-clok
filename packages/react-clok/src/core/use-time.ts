import { useEffect, useMemo, useState } from "react";
import {
  DEGREE_PER_HOUR,
  DEGREE_PER_MINUTE,
  DEGREE_PER_SECOND,
  FULL_MINUTE,
  FULL_SECOND,
} from "./constants";

export interface TimeOptions {
  /** An IANA time zone, such as "Asia/Tokyo". The default is the user's. */
  timeZone?: string;
  /** A fixed time to show, as a date or a timestamp, instead of the current time. */
  value?: Date | number;
}

/** The hour (0-23), minute and second of a date in a time zone. */
function getParts(date: Date, formatter: Intl.DateTimeFormat | null) {
  if (!formatter) {
    return {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds(),
    };
  }

  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  return { hour: get("hour"), minute: get("minute"), second: get("second") };
}

/**
 * The current time, updated every second, or the fixed time in `value`.
 *
 * It is null on the server and during hydration, because the server can't know
 * the time or the time zone in the user's browser. The exception is a fixed
 * time in a fixed time zone, which is the same everywhere. It is also null when
 * `value` is an invalid date.
 */
export default function useTime({ timeZone, value }: TimeOptions = {}) {
  // Null until mounted
  const [now, setNow] = useState<Date | null>(null);
  const isFixed = value !== undefined;

  const formatter = useMemo(
    () =>
      timeZone
        ? new Intl.DateTimeFormat("en-US-u-nu-latn", {
            timeZone,
            hourCycle: "h23",
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
          })
        : null,
    [timeZone],
  );

  useEffect(() => {
    const updateTime = () => setNow(new Date());

    updateTime();
    if (isFixed) return;

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [isFixed]);

  const canShowValue = now !== null || formatter !== null;
  const date = isFixed ? (canShowValue ? new Date(value) : null) : now;

  if (!date || Number.isNaN(date.getTime())) return null;

  const { hour, minute, second } = getParts(date, formatter);

  const secondDeg = second * DEGREE_PER_SECOND;
  const minuteDeg =
    minute * DEGREE_PER_MINUTE + (second / FULL_SECOND) * DEGREE_PER_MINUTE;
  const hourDeg =
    hour * DEGREE_PER_HOUR + (minute / FULL_MINUTE) * DEGREE_PER_HOUR;

  return { date, hour, minute, second, secondDeg, minuteDeg, hourDeg };
}
