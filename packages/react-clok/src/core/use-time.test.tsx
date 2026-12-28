import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import useTime from "./use-time";

const NOON_UTC = Date.UTC(2024, 0, 1, 12, 34, 56);

describe("useTime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOON_UTC);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ["Asia/Tokyo", 21, 34],
    ["America/New_York", 7, 34],
    ["Asia/Kolkata", 18, 4],
  ])("should give the time in %s", (timeZone, hour, minute) => {
    const { result } = renderHook(() => useTime({ timeZone }));

    expect(result.current).toMatchObject({ hour, minute, second: 56 });
  });

  it("should give midnight as hour 0", () => {
    const value = Date.UTC(2024, 0, 1, 0, 0, 0);
    const { result } = renderHook(() => useTime({ value, timeZone: "UTC" }));

    expect(result.current).toMatchObject({ hour: 0, hourDeg: 0 });
  });

  it("should keep a fixed time", () => {
    const value = new Date(2024, 0, 1, 10, 8, 30);
    const { result } = renderHook(() => useTime({ value }));

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(result.current).toMatchObject({ hour: 10, minute: 8, second: 30 });
    expect(vi.getTimerCount()).toBe(0);
  });

  it("should follow changes to the fixed time and go back to the current time", () => {
    const { result, rerender } = renderHook(
      (props: { value?: number }) => useTime({ ...props, timeZone: "UTC" }),
      { initialProps: { value: 0 } as { value?: number } },
    );
    expect(result.current).toMatchObject({ hour: 0, minute: 0, second: 0 });

    rerender({ value: 61_000 });
    expect(result.current).toMatchObject({ hour: 0, minute: 1, second: 1 });

    rerender({ value: undefined });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current).toMatchObject({ hour: 12, minute: 34, second: 57 });
  });

  it("should have no time for an invalid date", () => {
    const { result } = renderHook(() => useTime({ value: new Date("nope") }));

    expect(result.current).toBeNull();
  });
});
