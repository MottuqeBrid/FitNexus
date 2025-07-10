import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, element: <div>Home</div> },
      { path: "about", element: <div>About</div> },
    ],
  },
]);
export default router;
