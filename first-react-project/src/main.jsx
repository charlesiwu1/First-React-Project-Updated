import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./firebase";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import LoginPage from "./loginPage.jsx";
import SignupPage from "./signupPage.jsx";
import MainPage from "./mainPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import GuestOnlyRoute from "./GuestOnlyRoute.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Navigate to='login' replace /> },
      {
        path: "login",
        element: (
          <GuestOnlyRoute>
            <LoginPage />
          </GuestOnlyRoute>
        ),
      },
      {
        path: "loginPage",
        element: (
          <GuestOnlyRoute>
            <LoginPage />
          </GuestOnlyRoute>
        ),
      },
      {
        path: "signup",
        element: (
          <GuestOnlyRoute>
            <SignupPage />
          </GuestOnlyRoute>
        ),
      },
      {
        path: "signupPage",
        element: (
          <GuestOnlyRoute>
            <SignupPage />
          </GuestOnlyRoute>
        ),
      },
      {
        path: "main",
        element: (
          <ProtectedRoute>
            <MainPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "mainPage",
        element: (
          <ProtectedRoute>
            <MainPage />
          </ProtectedRoute>
        ),
      },
      { path: "*", element: <Navigate to='/login' replace /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
