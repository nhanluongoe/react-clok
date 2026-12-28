import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import ClockFrame from "./ClockFrame";

describe("Clock frame", () => {
  it("should have size of 300px by default", () => {
    const { container } = render(<ClockFrame />);
    const frame = container.querySelector("div");

    expect(frame).toHaveStyle("width: 300px");
    expect(frame).toHaveStyle("height: 300px");
  });

  it("should have size of 250px by passing size", () => {
    const { container } = render(<ClockFrame size="250px" />);
    const frame = container.querySelector("div");

    expect(frame).toHaveStyle("width: 250px");
    expect(frame).toHaveStyle("height: 250px");
  });

  it("should have box shadow by default", () => {
    const { container } = render(<ClockFrame />);
    const frame = container.firstChild;

    expect(frame).toHaveStyle("box-shadow: 0 0 15px rgba(0, 0, 0, 0.3)");
  });

  it("should have a specific box shadow by passing that value", () => {
    const { container } = render(
      <ClockFrame boxShadow="5 5 10px rgba(0, 0, 0, 0.5)" />,
    );
    const frame = container.firstChild;

    expect(frame).toHaveStyle("box-shadow: 5 5 10px rgba(0, 0, 0, 0.5)");
  });

  it("should have a frame width of 6px by default", () => {
    // jsdom doesn't support calc in borders, so check the HTML itself
    expect(renderToStaticMarkup(<ClockFrame />)).toContain(
      "border-width:calc(300px * 0.02)",
    );
    expect(renderToStaticMarkup(<ClockFrame size="50%" />)).toContain(
      "border-width:6px",
    );
  });

  it("should have a 8px of frame width by passing", () => {
    const { container } = render(<ClockFrame width="8px" />);
    const frame = container.firstChild;

    expect(frame).toHaveStyle("border-width: 8px");
  });

  it("should have a black frame by default", () => {
    const { container } = render(<ClockFrame />);
    const frame = container.firstChild;

    expect(frame).toHaveStyle("border-color: #313638");
  });

  it("should treat numeric sizes as pixels", () => {
    const { container } = render(<ClockFrame size={250} width={4} />);
    const frame = container.firstChild;

    expect(frame).toHaveStyle("width: 250px");
    expect(frame).toHaveStyle("height: 250px");
    expect(frame).toHaveStyle("border-width: 4px");
  });

  it("should include the border in its size", () => {
    const { container } = render(<ClockFrame />);

    expect(container.firstChild).toHaveStyle("box-sizing: border-box");
  });

  it("should scale the default border with the size", () => {
    expect(renderToStaticMarkup(<ClockFrame size={100} />)).toContain(
      "border-width:calc(100px * 0.02)",
    );
  });

  it("should not render styling props as attributes", () => {
    const { container } = render(
      <ClockFrame size="250px" width="4px" color="red" boxShadow="none" />,
    );

    expect(container.firstElementChild!.getAttributeNames()).toEqual(["style"]);
  });

  it("should have a background by passing", () => {
    const { container } = render(<ClockFrame background="white" />);

    expect(container.firstChild).toHaveStyle(
      "background-color: rgb(255, 255, 255)",
    );
    expect(container.firstElementChild!.getAttributeNames()).toEqual(["style"]);
  });
});
