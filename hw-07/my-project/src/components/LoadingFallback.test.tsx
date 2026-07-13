import { render, screen } from "@testing-library/react";
import LoadingFallback from "./LoadingFallback";

describe("LoadingFallback", () => {
  it("рендерит сообщение о загрузке", () => {
    render(<LoadingFallback />);

    expect(
      screen.getByRole("heading", { name: /загрузка/i })
    ).toBeInTheDocument();
  });

  it("показывает состояние загрузки", () => {
  render(<LoadingFallback />);

  expect(
    screen.getByText("Загрузка...")
  ).toBeInTheDocument();
});
});