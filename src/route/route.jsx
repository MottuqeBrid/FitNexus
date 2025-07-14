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
import MemberPrivateRoute from "./../routes/MemberPrivateRoute";
import AllUsers from "../pages/Dashboard/Admin/AllUsers/AllUsers";
import AllTrainers from "../pages/Trainers/AllTrainers";
import TrainerDetails from "../pages/Trainers/TrainerDetails/TrainerDetails";
import TrainerSlotsTable from "../pages/Dashboard/Trainer/TrainerSlotsTable/TrainerSlotsTable";
import TrainerBooking from "../pages/Dashboard/Member/TrainerBooking/TrainerBooking";
import Payment from "../components/payment/payment";
import ClassesPage from "../pages/Classes/ClassesPage";
import AddClass from "../pages/Dashboard/Admin/AddClass/AddClass";
import NewsletterSubscribers from "../pages/Dashboard/Admin/NewsletterSubscribers/NewsletterSubscribers";
import TrainerPrivateRoute from "./../routes/TrainerPrivateRoute";
import ManageSlots from "../pages/Dashboard/Trainer/ManageSlots/ManageSlots";
import ActivityLog from "./../pages/Dashboard/Member/ActivityLog/ActivityLog";
import Balance from "../pages/Dashboard/Admin/Balance/Balance";
import AddSlot from "../pages/Dashboard/Trainer/AddSlot/AddSlot";
import ForumPage from "../pages/Dashboard/ForumPage/ForumPage";
import Community from "../pages/Community/Community";
import PrivateForumPage from "./../pages/Dashboard/ForumPage/PrivateForumPage";
import Profile from "../pages/Dashboard/Profile/Profile";
import BookedTrainer from "../pages/Dashboard/Member/BookedTrainer/BookedTrainer";
import Review from "../pages/Dashboard/Trainer/Review/Review";
import NotFound from "./../pages/Error/NotFound";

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
        path: "classes",
        element: <ClassesPage />,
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
        path: "community",
        element: <Community />,
      },
      {
        path: "trainers/:id",
        element: (
          <PrivateRoute>
            <TrainerDetails />
          </PrivateRoute>
        ),
      },

      {
        path: "payment",
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        ),
      },
      {
        path: "booking/:id",
        element: (
          <PrivateRoute>
            <TrainerBooking />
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
        index: true,
        element: <Profile />,
      },
      {
        path: "add-slot",
        element: (
          <TrainerPrivateRoute>
            <AddSlot />
          </TrainerPrivateRoute>
        ),
      },
      {
        path: "be-a-trainer",
        element: (
          <MemberPrivateRoute>
            <BeATrainer />
          </MemberPrivateRoute>
        ),
      },
      {
        path: "my-classes",
        element: <TrainerSlotsTable />,
      },
      {
        path: "add-forum",
        element: (
          <PrivateForumPage>
            <ForumPage />
          </PrivateForumPage>
        ),
      },
      {
        path: "balance",
        element: (
          <AdminPrivateRoute>
            <Balance />
          </AdminPrivateRoute>
        ),
      },
      {
        path: "add-class",
        element: (
          <AdminPrivateRoute>
            <AddClass />
          </AdminPrivateRoute>
        ),
      },
      {
        path: "booked-trainer",
        element: (
          <MemberPrivateRoute>
            <BookedTrainer />
          </MemberPrivateRoute>
        ),
      },
      {
        path: "all-trainers",
        element: (
          <AdminPrivateRoute>
            <AppliedTrainers />
          </AdminPrivateRoute>
        ),
      },
      {
        path: "review",
        element: (
          <TrainerPrivateRoute>
            <Review />
          </TrainerPrivateRoute>
        ),
      },
      {
        path: "newsletter-subscribers",
        element: (
          <AdminPrivateRoute>
            <NewsletterSubscribers />
          </AdminPrivateRoute>
        ),
      },
      {
        path: "activity-log",
        element: (
          <MemberPrivateRoute>
            <ActivityLog />
          </MemberPrivateRoute>
        ),
      },

      {
        path: "manage-slots",
        element: (
          <TrainerPrivateRoute>
            <ManageSlots />
          </TrainerPrivateRoute>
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
  {
    path: "*",
    Component: NotFound,
  },
]);
export default router;
