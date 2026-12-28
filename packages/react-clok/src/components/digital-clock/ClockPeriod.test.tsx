import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ClockPeriod from "./ClockPeriod";

describe("digital clock period", () => {
  it.each([
    [0, "AM"],
    [11, "AM"],
    [12, "PM"],
    [23, "PM"],
  ])("should show hour %i as %s", (hour, period) => {
    render(<ClockPeriod hour={hour} />);

    expect(screen.getByTestId("clock-period")).toHaveTextContent(period);
    expect(screen.getByTestId("clock-period")).toBeVisible();
  });

  it("should be invisible without an hour", () => {
    render(<ClockPeriod />);

    expect(screen.getByTestId("clock-period")).not.toBeVisible();
  });

  it("should be hidden by passing", () => {
    const { container } = render(<ClockPeriod hour={1} show={false} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("should have the passed styles", () => {
    render(<ClockPeriod hour={1} color="red" fontSize={20} gap={4} />);

    expect(screen.getByTestId("clock-period")).toHaveStyle({
      color: "rgb(255, 0, 0)",
      fontSize: "20px",
      margin: "0px 4px",
    });
  });
});
