import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import DigitalClock from "./Clock";

describe("digital clock", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2024, 0, 1, 3, 30, 15));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should render properly", () => {
    render(<DigitalClock />);
    const time = screen.getByRole("time");

    expect(time).toBeInTheDocument();
  });

  it("should show the current time as soon as it is mounted", () => {
    render(<DigitalClock />);
    const time = screen.getByRole("time");

    expect(time).toHaveAttribute("datetime", new Date().toISOString());
  });

  it("should update the time every second", () => {
    render(<DigitalClock />);
    const time = screen.getByRole("time");

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(time).toHaveAttribute(
      "datetime",
      new Date(2024, 0, 1, 3, 30, 16).toISOString(),
    );
  });

  it("should show seconds by default", () => {
    render(<DigitalClock />);
    const seconds = screen.queryAllByTestId("clock-second-digit");

    expect(seconds[0]).toBeInTheDocument();
  });

  it("should hide seconds by passing", () => {
    render(<DigitalClock secondSegment={{ show: false }} />);
    const seconds = screen.queryAllByTestId("clock-second-digit");

    expect(seconds).toHaveLength(0);
  });
});
