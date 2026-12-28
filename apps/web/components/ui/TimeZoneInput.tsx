import { ComponentProps } from "react";

const TIME_ZONES = [
  ["Los Angeles", "America/Los_Angeles"],
  ["New York", "America/New_York"],
  ["London", "Europe/London"],
  ["Paris", "Europe/Paris"],
  ["Mumbai", "Asia/Kolkata"],
  ["Tokyo", "Asia/Tokyo"],
  ["Sydney", "Australia/Sydney"],
];

/** The value is empty for the local time. */
export default function TimeZoneInput(props: ComponentProps<"select">) {
  return (
    <label className="flex h-9 items-center gap-3">
      <span className="mr-auto">Time zone</span>
      <select
        {...props}
        className="cursor-pointer rounded-none border-b border-line bg-transparent py-1 text-ink outline-none transition-colors hover:border-muted focus:border-accent"
      >
        <option value="">Local</option>
        {TIME_ZONES.map(([city, timeZone]) => (
          <option key={timeZone} value={timeZone}>
            {city}
          </option>
        ))}
      </select>
    </label>
  );
}
