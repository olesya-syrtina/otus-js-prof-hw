import { render, screen } from "@testing-library/react";
import About from "./AboutPage";

describe("AboutPage", () => {
  it("рендерит заголовок", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: /О нас/i })
    ).toBeInTheDocument();

  });

  it("отображает текст страницы", () => {
    render(<About />);

    const text = screen.getByText(/это страница about/i);

    expect(text).toBeVisible();
  });
});