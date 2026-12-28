import { useEffect, useState } from "react";
import {
  DEGREE_PER_HOUR,
  DEGREE_PER_MINUTE,
  DEGREE_PER_SECOND,
  FULL_MINUTE,
  FULL_SECOND,
} from "./constants";

/**
 * The current time, updated every second. It is null on the server and during
 * hydration, because the server can't know the time in the user's browser.
 */
export default function useTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => setNow(new Date());

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!now) return null;

  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();

  const secondDeg = second * DEGREE_PER_SECOND;
  const minuteDeg =
    minute * DEGREE_PER_MINUTE + (second / FULL_SECOND) * DEGREE_PER_MINUTE;
  const hourDeg =
    hour * DEGREE_PER_HOUR + (minute / FULL_MINUTE) * DEGREE_PER_HOUR;

  return { now, hour, minute, second, secondDeg, minuteDeg, hourDeg };
}
