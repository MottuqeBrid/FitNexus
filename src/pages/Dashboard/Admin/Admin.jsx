import React from "react";
import { Outlet } from "react-router";

const Admin = () => {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>
        Welcome to the admin dashboard. Here you can manage users, view reports,
        and configure settings.
      </p>
      {/* Add more admin-specific components or features here */}
      <Outlet />
    </div>
  );
};

export default Admin;
