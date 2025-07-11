import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import PrivateRoute from "../routes/PrivateRoute";
import Home from "../pages/Home/Home";
import DashboardLayout from "../layouts/DashboardLayout";
import BeATrainer from "./../pages/Dashboard/Member/BeATrainer/BeATrainer";
import AppliedTrainers from "../pages/Dashboard/Admin/AppliedTrainers/AppliedTrainers";
import Unauthorized from "../pages/Error/Unauthorized";
import AdminPrivateRoute from "./../routes/AdminPrivateRoute";
import AllUsers from "../pages/Dashboard/Admin/AllUsers/AllUsers";
import AllTrainers from "../pages/Trainers/AllTrainers";
import TrainerDetails from "../pages/Trainers/TrainerDetails/TrainerDetails";
import TrainerSlotsTable from "../pages/Dashboard/Trainer/TrainerSlotsTable/TrainerSlotsTable";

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
        element: <AllTrainers />,
      },
      {
        path: "trainers/:id",
        element: (
          <PrivateRoute>
            <TrainerDetails />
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
      {
        path: "my-classes",
        element: <TrainerSlotsTable />,
      },
      {
        path: "trainers-application",
        element: (
          <AdminPrivateRoute>
            <AppliedTrainers />
          </AdminPrivateRoute>
        ),
      },
      {
        path: "users",
        element: (
          <AdminPrivateRoute>
            <AllUsers />
          </AdminPrivateRoute>
        ),
      },
    ],
  },
  {
    path: "unauthorized",
    Component: Unauthorized,
  },
]);
export default router;
