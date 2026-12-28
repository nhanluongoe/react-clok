import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ClockDigit from "./ClockDigit";

describe("digital clock digit", () => {
  it("should have color black by default", () => {
    render(<ClockDigit number={1} />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("border-right-color: rgb(49, 54, 56)");
    expect(digitBottom).toHaveStyle("border-right-color: rgb(49, 54, 56)");
  });

  it("should have color red by passing", () => {
    render(<ClockDigit number={1} color="red" />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("border-right-color: rgb(255, 0, 0)");
    expect(digitBottom).toHaveStyle("border-right-color: rgb(255, 0, 0)");
  });

  it("should have a width of 5px by default", () => {
    render(<ClockDigit number={1} />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("border-right-width: 5px");
    expect(digitBottom).toHaveStyle("border-right-width: 5px");
  });

  it("should have a width of 20px by passing", () => {
    render(<ClockDigit number={1} width={20} />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("border-right-width: 20px");
    expect(digitBottom).toHaveStyle("border-right-width: 20px");
  });

  it("should have a size of 70px by default", () => {
    render(<ClockDigit number={1} />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("height: 70px");
    expect(digitBottom).toHaveStyle("height: 70px");
  });

  it("should have a size of 200px by passing", () => {
    render(<ClockDigit number={1} size={200} />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("height: 200px");
    expect(digitBottom).toHaveStyle("height: 200px");
  });

  it("should have a gap of 10px by default", () => {
    render(<ClockDigit number={1} />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("margin: 0 10px");
    expect(digitBottom).toHaveStyle("margin: 0 10px");
  });

  it("should have a gap of 20px by passing", () => {
    render(<ClockDigit number={1} gap={20} />);
    const digitTop = screen.getByTestId("clock-digit-top");
    const digitBottom = screen.getByTestId("clock-digit-bottom");

    expect(digitTop).toHaveStyle("margin: 0 20px");
    expect(digitBottom).toHaveStyle("margin: 0 20px");
  });

  it("should include the border in its size", () => {
    render(<ClockDigit number={1} />);

    expect(screen.getByTestId("clock-digit-top")).toHaveStyle(
      "box-sizing: border-box",
    );
    expect(screen.getByTestId("clock-digit-bottom")).toHaveStyle(
      "box-sizing: border-box",
    );
  });

  it("should not render styling props as attributes", () => {
    render(<ClockDigit number={1} size={50} width={4} gap={2} color="red" />);
    const digitTop = screen.getByTestId("clock-digit-top");

    expect(digitTop.getAttributeNames().sort()).toEqual([
      "data-testid",
      "style",
    ]);
  });
});
