import { Outlet } from "react-router";
import SideNavigationSeparator from "../pages/Dashboard/SideNavigation/SideNavigation";
import Navbar from "../components/Navbar";
import SideNavigation from "../pages/Dashboard/SideNavigation/SideNavigation";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar */}
      <div className="lg:w-64">
        <SideNavigation />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <Navbar />

        {/* Outlet Content */}
        <main className="flex-1 p-6 bg-base-200">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
