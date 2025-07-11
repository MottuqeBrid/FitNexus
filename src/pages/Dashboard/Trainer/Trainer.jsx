import React from "react";
import { Outlet } from "react-router";

const Trainer = () => {
  return (
    <div>
      <h1>Trainer Dashboard</h1>
      <p>
        Welcome to the trainer dashboard. Here you can manage your training
        sessions, view client progress, and update your profile.
      </p>
      {/* Add more trainer-specific components or features here */}
      <Outlet />
    </div>
  );
};

export default Trainer;
