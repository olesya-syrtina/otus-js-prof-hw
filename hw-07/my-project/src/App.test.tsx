import { render, screen } from "@testing-library/react";
import App from "./App";

test("отображается главная страница", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Главная" })).toBeInTheDocument();
});