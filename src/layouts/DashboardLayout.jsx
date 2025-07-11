import { Outlet } from "react-router";
import SideNavigationSeparator from "../pages/Dashboard/SideNavigationSeparator/SideNavigationSeparator";
import Navbar from "../components/Navbar";
import Dashboard from "../pages/Dashboard/Dashboard";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-base-100">
      {/* Sidebar */}
      <SideNavigationSeparator />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* Navbar */}
        <header className="bg-base-100 shadow-sm border-b">
          <Navbar />
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <Dashboard />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
