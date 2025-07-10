import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import ThemeToggle from "../components/ThemeToggle";
// import { Button } from "flowbite-react";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition">
        <header className="p-4 flex justify-end">
          <ThemeToggle />
        </header>
        <main className="p-4">
          <h1 className="text-3xl font-bold">Hello Tailwind Dark Mode 🌗</h1>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
