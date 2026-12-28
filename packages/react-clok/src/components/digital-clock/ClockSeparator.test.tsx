import { describe, expect, it } from "vitest";
import ClockSeparator from "./ClockSeparator";
import { render, screen } from "@testing-library/react";

describe("digital clock separators", () => {
  it("should render properly", () => {
    render(<ClockSeparator />);
    const separators = screen.queryAllByTestId("clock-separator-dot");

    expect(separators).toHaveLength(2);
  });

  it("should be hidden by passing", () => {
    const { container } = render(<ClockSeparator show={false} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("should have color black by default", () => {
    render(<ClockSeparator />);
    const separators = screen.queryAllByTestId("clock-separator-dot");

    expect(separators[0]).toHaveStyle("background-color: rgb(49, 54, 56)");
  });

  it("should have color red by passing", () => {
    render(<ClockSeparator color="red" />);
    const separators = screen.queryAllByTestId("clock-separator-dot");

    expect(separators[0]).toHaveStyle("background-color: rgb(255, 0, 0)");
  });

  it("should have a size of 10px by default", () => {
    render(<ClockSeparator />);
    const separators = screen.queryAllByTestId("clock-separator-dot");

    expect(separators[0]).toHaveStyle("width: 10px");
    expect(separators[0]).toHaveStyle("height: 10px");
  });

  it("should have a size of 12px by passing", () => {
    render(<ClockSeparator size={12} />);
    const separators = screen.queryAllByTestId("clock-separator-dot");

    expect(separators[0]).toHaveStyle("width: 12px");
    expect(separators[0]).toHaveStyle("height: 12px");
  });

  it("should not render styling props as attributes", () => {
    render(<ClockSeparator size={12} color="red" />);
    const separators = screen.queryAllByTestId("clock-separator-dot");

    expect(separators[0]).not.toHaveAttribute("size");
    expect(separators[0]).not.toHaveAttribute("color");
  });
});
