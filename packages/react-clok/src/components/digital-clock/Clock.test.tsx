import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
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

  it("should keep the seconds when only their color is passed", () => {
    render(<DigitalClock secondSegment={{ color: "red" }} />);

    expect(screen.queryAllByTestId("clock-second-digit")).not.toHaveLength(0);
  });

  it("should hide the separators by passing", () => {
    render(<DigitalClock separator={{ show: false }} />);

    expect(screen.queryAllByTestId("clock-separator-dot")).toHaveLength(0);
  });

  it("should give screen readers the time as text", () => {
    render(<DigitalClock />);

    expect(screen.getByText("03:30:15")).toBeInTheDocument();
  });

  it("should leave the seconds out of the text when they are hidden", () => {
    render(<DigitalClock secondSegment={{ show: false }} />);

    expect(screen.getByText("03:30")).toBeInTheDocument();
  });

  it("should not show a wrong time before it is mounted", () => {
    const html = document.createElement("div");
    html.innerHTML = renderToString(<DigitalClock />);

    expect(html.querySelector("time")).not.toHaveAttribute("datetime");
    expect(html.querySelectorAll("[data-testid^=clock-second]")).toHaveLength(
      4,
    );
    // The digits only get a border color when they show a number
    expect(html.innerHTML).not.toMatch(/border-\w+-color/);
  });
});
