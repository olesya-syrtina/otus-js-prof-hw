import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";

import Home from "./HomePage";
import userReducer from "../slices/userSlice";

function renderHome() {
  const store = configureStore({
    reducer: {
      user: userReducer,
    },
    preloadedState: {
      user: {
        selectedUserId: "10",
      },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </Provider>
  );
}

describe("HomePage", () => {
  it("рендерит заголовок, ссылки и выбранного пользователя", () => {
    renderHome();

    expect(
      screen.getByRole("heading", { name: /Главная/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Главная/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /О нас/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/выбранный пользователь: 10/i)
    ).toBeInTheDocument();
  });

  it("Нажает на ссылку 'О нас'", async () => {
    const user = userEvent.setup();

    renderHome();

    const aboutLink = screen.getByRole("link", {
      name: /О нас/i,
    });

    await user.click(aboutLink);

    expect(aboutLink).toHaveAttribute("href", "/about");
  });

  it("Показывает пустое значение, если пользователь не выбран", () => {
  const store = configureStore({
    reducer: {
      user: userReducer,
    },
    preloadedState: {
      user: {
        selectedUserId: null,
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </Provider>
  );

  expect(
    screen.getByText(/выбранный пользователь:/i)
  ).toBeInTheDocument();
  
});



});