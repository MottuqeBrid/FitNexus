import { Link, NavLink } from "react-router";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";
import { FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo/Logo";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logOut()
      .then(() => toast.success("Logged out successfully"))
      .catch((err) => toast.error(err.message));
    setIsOpen(false); // Close mobile menu after logout
  };

  const handleLinkClick = () => {
    setIsOpen(false); // Close mobile menu when navigation link is clicked
  };

  const navLinks = (
    <>
      <NavLink
        to="/"
        onClick={handleLinkClick}
        className={({ isActive }) =>
          `px-3 py-2 rounded-md transition-colors duration-200 ${
            isActive
              ? "text-primary font-semibold bg-primary/10"
              : "hover:text-primary hover:bg-primary/5"
          }`
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/trainers"
        onClick={handleLinkClick}
        className={({ isActive }) =>
          `px-3 py-2 rounded-md transition-colors duration-200 ${
            isActive
              ? "text-primary font-semibold bg-primary/10"
              : "hover:text-primary hover:bg-primary/5"
          }`
        }
      >
        Trainers
      </NavLink>
      <NavLink
        to="/classes"
        onClick={handleLinkClick}
        className={({ isActive }) =>
          `px-3 py-2 rounded-md transition-colors duration-200 ${
            isActive
              ? "text-primary font-semibold bg-primary/10"
              : "hover:text-primary hover:bg-primary/5"
          }`
        }
      >
        Classes
      </NavLink>
      <NavLink
        to="/community"
        onClick={handleLinkClick}
        className={({ isActive }) =>
          `px-3 py-2 rounded-md transition-colors duration-200 ${
            isActive
              ? "text-primary font-semibold bg-primary/10"
              : "hover:text-primary hover:bg-primary/5"
          }`
        }
      >
        Community
      </NavLink>
      {user && (
        <NavLink
          to="/dashboard"
          onClick={handleLinkClick}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-colors duration-200 ${
              isActive
                ? "text-primary font-semibold bg-primary/10"
                : "hover:text-primary hover:bg-primary/5"
            }`
          }
        >
          Dashboard
        </NavLink>
      )}
    </>
  );

  const sideNaveLinks = (
    <>
      <ThemeToggle />
      {user ? (
        <>
          <div className="tooltip tooltip-bottom" data-tip={user.displayName}>
            <img
              src={user.photoURL || "/default-avatar.png"}
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-primary object-cover"
            />
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-accent text-base hover:bg-secondary duration-300 transition-colors"
          >
            <FaSignOutAlt /> Logout
          </button>
        </>
      ) : (
        <Link
          to="/login"
          onClick={handleLinkClick}
          className="flex items-center gap-2 bg-accent text-base px-4 py-2 rounded-md hover:bg-accent/80 transition-colors duration-200"
        >
          <FaUserCircle className="text-lg" /> Login
        </Link>
      )}
    </>
  );

  return (
    <nav className="bg-base-100 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Logo />
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2">{navLinks}</div>

        {/* User Auth / Profile */}
        <div className="hidden lg:flex items-center gap-4">{sideNaveLinks}</div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-base-100 border-t transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-4 py-4 space-y-2">
          {/* Mobile Navigation Links */}
          <div className="flex flex-col space-y-1">{navLinks}</div>

          {/* Mobile Auth/Profile Section */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">{sideNaveLinks}</div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
