import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import User from "./UserPage";
import userReducer from "../slices/userSlice";

function renderUser() {
  const store = configureStore({
    reducer: {
      user: userReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/users/10"]}>
        <Routes>
          <Route path="/users/:id" element={<User />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("UserPage", () => {

  it("рендерит страницу", () => {
    renderUser();

    expect(
      screen.getByRole("heading", { name: /пользователь/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/пользователь: 10/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /на главную/i })
    ).toBeInTheDocument();
  });


  it("позволяет нажать ссылку 'На главную'", async () => {
    const user = userEvent.setup();

    renderUser();

    const homeLink = screen.getByRole("link", {
      name: /на главную/i,
    });

    await user.click(homeLink);

    expect(homeLink).toHaveAttribute("href", "/");
  });


  it("не показывает id, если параметр отсутствует", () => {
    const store = configureStore({
      reducer: {
        user: userReducer,
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/users"]}>
          <Routes>
            <Route path="/users" element={<User />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(
      screen.getByText(/пользователь:/i)
    ).toHaveTextContent("Пользователь:");
  });

});