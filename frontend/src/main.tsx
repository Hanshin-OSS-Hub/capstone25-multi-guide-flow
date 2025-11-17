import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import "./index.css";

// 페이지 컴포넌트 import
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { AuthProvider } from "./auth/AuthContext"; // ✅ 추가

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App 안에 <Outlet /> 있어야 함
    children: [
      {
        index: true, // 기본 경로 "/"
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      {" "}
      {/* ✅ 전체 앱을 AuthProvider로 감싸기 */}
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
