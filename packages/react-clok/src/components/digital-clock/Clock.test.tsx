import { createRef } from "react";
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
    // Every border of a digit is transparent until it shows a number
    expect(html.innerHTML).toMatch(/border-top-color:transparent/);
    expect(html.innerHTML).not.toMatch(/border-\w+-color:(?!transparent)/);
  });

  it("should pass other props and the ref to the root element", () => {
    const ref = createRef<HTMLTimeElement>();
    render(
      <DigitalClock
        ref={ref}
        id="clock"
        className="my-clock"
        style={{ opacity: 0.5 }}
        aria-label="Local time"
      />,
    );
    const time = screen.getByRole("time");

    expect(ref.current).toBe(time);
    expect(time).toHaveAttribute("id", "clock");
    expect(time).toHaveAttribute("aria-label", "Local time");
    expect(time).toHaveClass("my-clock");
    expect(time).toHaveStyle("opacity: 0.5");
  });

  it("should not render style elements, which can break hydration", () => {
    expect(renderToString(<DigitalClock />)).not.toContain("<style");
  });

  it("should use the time zone", () => {
    render(
      <DigitalClock
        value={Date.UTC(2024, 0, 1, 12, 34, 56)}
        timeZone="Asia/Tokyo"
      />,
    );

    expect(screen.getByText("21:34:56")).toBeInTheDocument();
    expect(screen.queryByTestId("clock-period")).not.toBeInTheDocument();
  });

  it.each([
    [0, "12:00:00 AM"],
    [9, "09:00:00 AM"],
    [12, "12:00:00 PM"],
    [21, "09:00:00 PM"],
  ])("should show hour %i as %s on a 12-hour clock", (hour, text) => {
    render(<DigitalClock hour12 value={new Date(2024, 0, 1, hour)} />);

    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByTestId("clock-period")).toHaveTextContent(
      text.slice(-2),
    );
  });

  it("should hide the period by passing", () => {
    render(<DigitalClock hour12 period={{ show: false }} />);

    expect(screen.queryByTestId("clock-period")).not.toBeInTheDocument();
  });

  it("should use the color for every part", () => {
    render(<DigitalClock hour12 color="red" value={new Date(2024, 0, 1, 8)} />);
    const red = "rgb(255, 0, 0)";

    // 0 and 8 have a right border at the top and the bottom
    for (const digit of screen.getAllByTestId(/-digit$/)) {
      expect(digit).toHaveStyle(`border-right-color: ${red}`);
    }
    expect(screen.getAllByTestId("clock-separator-dot")[0]).toHaveStyle(
      `background-color: ${red}`,
    );
    expect(screen.getByTestId("clock-period")).toHaveStyle(`color: ${red}`);
    expect(screen.getByRole("time")).not.toHaveAttribute("color");
  });

  it("should share the segment settings and let each segment override them", () => {
    render(
      <DigitalClock
        color="red"
        segment={{ size: 40, color: "blue" }}
        minuteSegment={{ size: 50 }}
        secondSegment={{ color: "lime" }}
        value={new Date(2024, 0, 1, 8, 8, 8)}
      />,
    );

    expect(screen.getAllByTestId("clock-hour-digit")[0]).toHaveStyle({
      width: "40px",
      borderRightColor: "rgb(0, 0, 255)",
    });
    expect(screen.getAllByTestId("clock-minute-digit")[0]).toHaveStyle({
      width: "50px",
      borderRightColor: "rgb(0, 0, 255)",
    });
    expect(screen.getAllByTestId("clock-second-digit")[0]).toHaveStyle({
      width: "40px",
      borderRightColor: "rgb(0, 255, 0)",
    });
    expect(screen.getAllByTestId("clock-separator-dot")[0]).toHaveStyle(
      "background-color: rgb(255, 0, 0)",
    );
  });
});
