import { Outlet } from "react-router";
import SideNavigationSeparator from "../pages/Dashboard/SideNavigationSeparator/SideNavigationSeparator";

const DashboardLayout = () => {
  return (
    <div>
      <SideNavigationSeparator />
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
