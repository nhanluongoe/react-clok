import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ClockCenter from "./ClockCenter";

describe("clock center", () => {
  it("should treat a numeric size as pixels", () => {
    const { container } = render(<ClockCenter size={12} />);

    expect(container.firstChild).toHaveStyle("width: 12px");
    expect(container.firstChild).toHaveStyle("height: 12px");
  });

  it("should not render styling props as attributes", () => {
    const { container } = render(<ClockCenter size={12} color="red" />);

    expect(container.firstChild).not.toHaveAttribute("size");
    expect(container.firstChild).not.toHaveAttribute("color");
  });

  it("should be hidden by passing", () => {
    const { container } = render(<ClockCenter show={false} />);

    expect(container).toBeEmptyDOMElement();
  });
});
