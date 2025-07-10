import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import { FooterWithSocialLinks } from "../components/Footer";

// import { Button } from "flowbite-react";

const MainLayout = () => {
  return (
    <div className="w-full ">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-4 min-h-screen">
        <Outlet />
      </main>
      <FooterWithSocialLinks />
    </div>
  );
};

export default MainLayout;
