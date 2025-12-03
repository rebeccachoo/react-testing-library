import { render, screen } from "@testing-library/react";
import Greet from "./Greet";

describe("Greet Component", () => {
  it("Greet renders correctly", () => {
    render(<Greet />);
    const textElement = screen.getByText("Hello");
    expect(textElement).toBeInTheDocument();
  });

  describe("Greet with name prop", () => {
    it("Greet renders with a name", () => {
      render(<Greet name="Rebecca" />);
      const textElement = screen.getByText("Hello Rebecca");
      expect(textElement).toBeInTheDocument();
    });
  });
});
