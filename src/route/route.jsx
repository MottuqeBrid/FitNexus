import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import PrivateRoute from "../routes/PrivateRoute";
import Home from "../pages/Home/Home";
import DashboardLayout from "../layouts/DashboardLayout";
import Admin from "./../pages/Dashboard/Admin/Admin";
import Trainer from "./../pages/Dashboard/Trainer/Trainer";
import Member from "./../pages/Dashboard/Member/Member";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "about",
        element: <div>About</div>,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "trainers",
        element: (
          <PrivateRoute>
            <div>Trainers</div>
          </PrivateRoute>
        ),
      },
      {
        path: "dashboard",
        element: (
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        ),
        children: [
          {
            path: "admin",
            element: <Admin />,
          },
          {
            path: "trainer",
            element: <Trainer />,
          },
          {
            path: "member",
            element: <Member />,
          },
        ],
      },
    ],
  },
]);
export default router;
