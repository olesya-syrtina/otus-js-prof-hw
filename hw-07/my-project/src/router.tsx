import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import Home from "./pages/HomePage";


const About = lazy(() => import("./pages/AboutPage"));
const User = lazy(() => import("./pages/UserPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/users/:id",
    element: <User />,
  },
]);