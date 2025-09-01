// AppRoute.tsx
import Home from "@/components/Home/Home";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import MainLayOut from "@/layout/MainLayOut";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Outlet />,
    children: [
      { index: true, element: <MainLayOut><Home /></MainLayOut> },
     
    ],
  },
]);

export default function AppRoute() {
  return <RouterProvider router={router} />;
}
