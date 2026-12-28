import { createRef } from "react";
import { act, render, screen } from "@testing-library/react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Clock from "./Clock";

describe("clock", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2024, 0, 1, 3, 30, 15));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should show the current time as soon as it is mounted", () => {
    render(<Clock />);
    const time = screen.getByRole("time");

    expect(time).toHaveAttribute("datetime", new Date().toISOString());
  });

  it("should update the time every second", () => {
    render(<Clock />);
    const time = screen.getByRole("time");

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(time).toHaveAttribute(
      "datetime",
      new Date(2024, 0, 1, 3, 30, 16).toISOString(),
    );
  });

  it("should rotate the hands without adding new styles", () => {
    const { container } = render(<Clock />);
    const secondHand =
      container.querySelectorAll<HTMLElement>("time > div > div")[2]!;
    const styleCount = document.querySelectorAll("style").length;

    // 15 seconds is 90deg, and the hand is drawn from the 3 o'clock position
    expect(secondHand.style.transform).toBe("rotate(0deg) translateY(-50%)");

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(secondHand.style.transform).toBe("rotate(30deg) translateY(-50%)");
    expect(document.querySelectorAll("style")).toHaveLength(styleCount);
  });

  it("should have the default size for each hand", () => {
    const { container } = render(<Clock />);
    const [hour, minute, second] =
      container.querySelectorAll("time > div > div");

    expect(hour).toHaveStyle({ width: "24%", height: "5px" });
    expect(minute).toHaveStyle({ width: "35%", height: "5px" });
    expect(second).toHaveStyle({ width: "39%", height: "2px" });
  });

  it("should give screen readers the time as text", () => {
    render(<Clock />);

    // Newer versions of ICU put a narrow no-break space before AM
    expect(screen.getByText(/^3:30:15\sAM$/)).toBeInTheDocument();
    expect(screen.getByText("12").closest("[aria-hidden]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("should not show a wrong time before it is mounted", () => {
    const html = document.createElement("div");
    html.innerHTML = renderToString(<Clock />);

    expect(html.querySelector("time")).not.toHaveAttribute("datetime");
    expect(html.innerHTML).not.toContain("rotate(-90deg) translateY(-50%)");
    expect(
      html.querySelectorAll("[data-testid=clock-primary-mark]"),
    ).toHaveLength(12);
  });

  it("should use the locale for the numbers", () => {
    render(<Clock locale="ar-EG" />);

    expect(screen.getByText("١٢")).toBeInTheDocument();
  });

  it("should use the locale of the mark for the numbers", () => {
    render(<Clock locale="en-US" mark={{ locale: "ar-EG" }} />);

    expect(screen.getByText("١٢")).toBeInTheDocument();
  });

  it("should pass other props and the ref to the root element", () => {
    const ref = createRef<HTMLTimeElement>();
    render(
      <Clock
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
    expect(renderToString(<Clock />)).not.toContain("<style");
  });

  it("should let the style of the root element override its layout", () => {
    render(<Clock style={{ display: "none" }} />);

    expect(screen.getByRole("time", { hidden: true })).toHaveStyle(
      "display: none",
    );
  });

  it("should show a fixed time in a time zone, also on the server", () => {
    const html = document.createElement("div");
    html.innerHTML = renderToString(
      <Clock value={Date.UTC(2024, 0, 1, 12, 0, 0)} timeZone="Asia/Tokyo" />,
    );

    // 9 PM is 270deg after a full turn
    expect(html.innerHTML).toContain("rotate(540deg) translateY(-50%)");
    expect(html).toHaveTextContent(/9:00:00\sPM/);
  });

  it("should wait for the browser's time zone to show a fixed time", () => {
    const html = document.createElement("div");
    html.innerHTML = renderToString(<Clock value={0} />);

    expect(html.querySelector("time")).not.toHaveAttribute("datetime");
  });

  it("should fill its parent when its size is a percentage", () => {
    render(<Clock frame={{ size: "50%" }} />);

    expect(screen.getByRole("time")).toHaveStyle("width: auto");
    // jsdom doesn't support fit-content, so check the HTML itself
    expect(renderToStaticMarkup(<Clock />)).toMatch(
      /^<time style="[^"]*width:fit-content/,
    );
  });

  it("should use the color for every part", () => {
    const { container } = render(<Clock color="red" />);
    const red = "rgb(255, 0, 0)";
    const frame = container.querySelector("time > div")!;
    const [hour, minute, second] = frame.querySelectorAll(":scope > div");

    expect(frame).toHaveStyle("border-color: red");
    for (const part of [
      hour,
      minute,
      second,
      frame.lastElementChild,
      screen.getAllByTestId("clock-primary-mark")[0],
      screen.getAllByTestId("clock-secondary-mark")[0],
    ]) {
      expect(part).toHaveStyle(`background-color: ${red}`);
    }
    expect(screen.getByText("12")).toHaveStyle(`color: ${red}`);
    expect(screen.getByRole("time")).not.toHaveAttribute("color");
  });

  it("should prefer the color of a part", () => {
    render(
      <Clock
        color="red"
        mark={{ number: { color: "blue" }, primaryMark: { color: undefined } }}
      />,
    );

    expect(screen.getByText("12")).toHaveStyle("color: rgb(0, 0, 255)");
    expect(screen.getAllByTestId("clock-primary-mark")[0]).toHaveStyle(
      "background-color: rgb(255, 0, 0)",
    );
  });

  it("should leave the seconds out of the text when their hand is hidden", () => {
    render(<Clock secondHand={{ show: false }} />);

    expect(screen.getByText(/^3:30\sAM$/)).toBeInTheDocument();
  });
});
