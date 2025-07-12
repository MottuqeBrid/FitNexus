import { Outlet } from "react-router";
import SideNavigationSeparator from "../pages/Dashboard/SideNavigationSeparator/SideNavigationSeparator";
import Navbar from "../components/Navbar";

const DashboardLayout = () => {
  return (
    <div className="">
      <div className="">
        <SideNavigationSeparator />
      </div>
      <main className="border w-full">
        <Navbar />
        <h1>content</h1>
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
