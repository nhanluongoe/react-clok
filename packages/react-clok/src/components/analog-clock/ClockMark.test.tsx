import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ClockMark from "./ClockMark";

describe("clock mark", () => {
  it("should show number by default", () => {
    const { container } = render(<ClockMark />);
    const number = container.querySelector("span");

    expect(number).toBeInTheDocument();
  });

  it("should hide number by passing", () => {
    const { container } = render(
      <ClockMark
        number={{
          show: false,
        }}
      />,
    );
    const number = container.querySelector("span");

    expect(number).not.toBeInTheDocument();
  });

  it("should have black number by default", () => {
    const { container } = render(<ClockMark />);
    const number = container.querySelector("span");

    expect(number).toHaveStyle("color: rgb(49, 54, 56)");
  });

  it("should have red number by passing", () => {
    const { container } = render(
      <ClockMark
        number={{
          color: "red",
        }}
      />,
    );
    const number = container.querySelector("span");

    expect(number).toHaveStyle("color: rgb(255, 0, 0)");
  });

  it("should have primary mark shown by default", () => {
    render(<ClockMark />);
    const marks = screen.queryAllByTestId("clock-primary-mark");

    expect(marks).toHaveLength(12);
  });

  it("should have primary mark hidden by passing", () => {
    render(<ClockMark primaryMark={{ show: false }} />);
    const marks = screen.queryAllByTestId("clock-primary-mark");

    expect(marks).toHaveLength(0);
  });

  it("should show primary mark with black color by default", () => {
    render(<ClockMark />);
    const marks = screen.queryAllByTestId("clock-primary-mark");

    expect(marks[0]).toHaveStyle("background-color: rgb(49, 54, 56)");
  });

  it("should show primary mark with red color by passing", () => {
    render(
      <ClockMark
        primaryMark={{
          color: "red",
        }}
      />,
    );
    const marks = screen.queryAllByTestId("clock-primary-mark");

    expect(marks[0]).toHaveStyle("background-color: rgb(255, 0, 0)");
  });

  it("should have primary mark with 3px width by default", () => {
    render(<ClockMark />);
    const marks = screen.queryAllByTestId("clock-primary-mark");

    expect(marks[0]).toHaveStyle("width: 3px");
  });

  it("should have primary mark with 8px width by passing", () => {
    render(
      <ClockMark
        primaryMark={{
          width: "8px",
        }}
      />,
    );
    const marks = screen.queryAllByTestId("clock-primary-mark");

    expect(marks[0]).toHaveStyle("width: 8px");
  });

  it("should have secondary mark shown by default", () => {
    render(<ClockMark />);

    expect(screen.queryAllByTestId("clock-secondary-mark")).toHaveLength(48);
  });

  it("should have secondary mark with 2px width by default", () => {
    render(<ClockMark />);
    const marks = screen.queryAllByTestId("clock-secondary-mark");

    expect(marks[0]).toHaveStyle("width: 2px");
  });

  it("should scale the numbers with the clock by default", () => {
    const { container } = render(<ClockMark />);

    // jsdom doesn't resolve container units, so check the CSS itself
    const { className } = container.querySelector("span")!;
    const css = document.head.textContent!;
    const rule = css.slice(css.indexOf(`.${className}{`)).split("}")[0];

    expect(rule).toContain("font-size:1rem;font-size:max(8px, 5.5556cqw);");
  });

  it("should keep secondary mark shown when only its color is passed", () => {
    render(<ClockMark secondaryMark={{ color: "red" }} />);
    const marks = screen.queryAllByTestId("clock-secondary-mark");

    expect(marks).toHaveLength(48);
    expect(marks[0]).toHaveStyle("background-color: rgb(255, 0, 0)");
  });

  it("should have secondary mark hidden by passing", () => {
    render(<ClockMark secondaryMark={{ show: false }} />);

    expect(screen.queryAllByTestId("clock-secondary-mark")).toHaveLength(0);
  });

  it("should treat numeric sizes as pixels", () => {
    const { container } = render(
      <ClockMark
        primaryMark={{ width: 8 }}
        secondaryMark={{ width: 4 }}
        number={{ fontSize: 20 }}
      />,
    );

    expect(screen.getAllByTestId("clock-primary-mark")[0]).toHaveStyle(
      "width: 8px",
    );
    expect(screen.getAllByTestId("clock-secondary-mark")[0]).toHaveStyle(
      "width: 4px",
    );
    expect(container.querySelector("span")).toHaveStyle("font-size: 20px");
  });

  it("should not render styling props as attributes", () => {
    const { container } = render(
      <ClockMark
        primaryMark={{ width: 8, color: "red" }}
        number={{ color: "red", fontSize: 20, fontWeight: 400 }}
      />,
    );

    expect(
      screen
        .getAllByTestId("clock-primary-mark")[0]!
        .getAttributeNames()
        .sort(),
    ).toEqual(["class", "data-testid"]);
    expect(container.querySelector("span")!.getAttributeNames()).toEqual([
      "class",
    ]);
  });
});
