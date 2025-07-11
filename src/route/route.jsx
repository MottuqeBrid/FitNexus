import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import PrivateRoute from "../routes/PrivateRoute";
import Home from "../pages/Home/Home";
import DashboardLayout from "../layouts/DashboardLayout";
import BeATrainer from "./../pages/Dashboard/Member/BeATrainer/BeATrainer";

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
    ],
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
        path: "be-a-trainer",
        element: <BeATrainer />,
      },
    ],
  },
]);
export default router;
