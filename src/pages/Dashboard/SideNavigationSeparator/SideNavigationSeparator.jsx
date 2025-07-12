import React, { useState } from "react";
import Logo from "../../../components/Logo/Logo";
import { Link } from "react-router";
import useUserRole from "../../../hooks/useUserRole";
import Trainer from "./../Trainer/Trainer";

export default function SideNavigationSeparator() {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const { role } = useUserRole();

  const handleLinkClick = () => {
    setIsSideNavOpen(false);
  };

  const sideLinks = (
    <>
      <li className="px-3">
        <Link
          to="/dashboard"
          className="block py-2 px-4 rounded-lg hover:bg-slate-100 transition-colors duration-200"
          onClick={handleLinkClick}
        >
          Dashboard
        </Link>
      </li>
      {role === "admin" && (
        <>
          <li className="px-3">
            <Link
              to="/dashboard/users"
              className="block py-2 px-4 rounded-lg hover:bg-slate-100 transition-colors duration-200"
              onClick={handleLinkClick}
            >
              Users
            </Link>
          </li>

          <li className="px-3">
            <Link
              to="/dashboard/trainers-application"
              className="block py-2 px-4 rounded-lg hover:bg-slate-100 transition-colors duration-200"
              onClick={handleLinkClick}
            >
              Trainers Application
            </Link>
          </li>
        </>
      )}
      {role === "trainer" && (
        <>
          <li className="px-3">
            <Link
              to="/dashboard/my-classes"
              className="block py-2 px-4 rounded-lg hover:bg-slate-100 transition-colors duration-200"
              onClick={handleLinkClick}
            >
              My Classes
            </Link>
          </li>
          <li className="px-3">
            <Link
              to="/dashboard/add-class"
              className="block py-2 px-4 rounded-lg hover:bg-slate-100 transition-colors duration-200"
              onClick={handleLinkClick}
            >
              Add Classes
            </Link>
          </li>
        </>
      )}
      {role === "member" && (
        <>
          <li className="px-3">
            <Link
              to="/dashboard/be-a-trainer"
              className="block py-2 px-4 rounded-lg hover:bg-slate-100 transition-colors duration-200"
              onClick={handleLinkClick}
            >
              Be a Trainer
            </Link>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="relative">
      <button
        title="Side navigation"
        type="button"
        className={`visible bg-accent fixed top-16 right-2 block h-10 w-10 rounded z-50 lg:hidden ${
          isSideNavOpen
            ? "visible opacity-100 [&_span:nth-child(1)]:w-6 [&_span:nth-child(1)]:translate-y-0 [&_span:nth-child(1)]:rotate-45 [&_span:nth-child(3)]:w-0 [&_span:nth-child(2)]:-rotate-45"
            : ""
        }`}
        aria-haspopup="menu"
        aria-label="Side navigation"
        aria-expanded={isSideNavOpen ? "true" : "false"}
        aria-controls="nav-menu-2"
        onClick={() => setIsSideNavOpen(!isSideNavOpen)}
      >
        <div className="absolute top-1/2 left-1/2 w-6 -translate-x-1/2 -translate-y-1/2 transform">
          <span
            aria-hidden="true"
            className="absolute block h-0.5 w-6 -translate-y-2 transform rounded-full bg-slate-700 transition-all duration-300"
          ></span>
          <span
            aria-hidden="true"
            className="absolute block h-0.5 w-6 transform rounded-full bg-slate-700 transition-all duration-300"
          ></span>
          <span
            aria-hidden="true"
            className="absolute block h-0.5 w-6 translate-y-2 transform rounded-full bg-slate-700 transition-all duration-300"
          ></span>
        </div>
      </button>

      {/*  <!-- Side Navigation --> */}
      <aside
        id="nav-menu-2"
        aria-label="Side navigation"
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-base-100 border-r border-r-slate-200 transition-transform duration-300 ease-in-out ${
          isSideNavOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          <div className="p-4 mt-6">{/* <Logo /> */}</div>
          <nav
            aria-label="side navigation"
            className="flex-1 divide-y divide-slate-100 overflow-auto"
          >
            <div>
              <ul className="flex flex-1 flex-col gap-1 py-3">{sideLinks}</ul>
            </div>
            <div>
              <ul className="flex flex-1 flex-col gap-1 py-3">
                <li className="px-3 w-full flex items-center">
                  <Link
                    to="/dashboard/profile"
                    className="block py-2 px-4 rounded-lg hover:bg-slate-100 transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    Profile
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </aside>

      {/*  <!-- Backdrop --> */}
      <div
        className={`fixed inset-0 z-30 bg-slate-900/20 transition-opacity duration-300 lg:hidden ${
          isSideNavOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsSideNavOpen(false)}
      ></div>
      {/*  <!-- End Side navigation menu with content separator --> */}
    </div>
  );
}
