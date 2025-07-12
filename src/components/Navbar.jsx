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
  };

  const navLinks = (
    <>
      <NavLink to="/" className="px-3 py-2 hover:text-primary">
        Home
      </NavLink>
      <NavLink to="/trainers" className="px-3 py-2 hover:text-primary">
        Trainers
      </NavLink>
      <NavLink to="/classes" className="px-3 py-2 hover:text-primary">
        Classes
      </NavLink>
      <NavLink to="/community" className="px-3 py-2 hover:text-primary">
        Community
      </NavLink>
      {user && (
        <NavLink to="/dashboard" className="px-3 py-2 hover:text-primary">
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
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-accent text-base hover:bg-secondary duration-300"
          >
            <FaSignOutAlt /> Logout
          </button>
        </>
      ) : (
        <Link
          to="/login"
          className="flex items-center gap-2 bg-accent text-base px-4 py-2 rounded-md hover:bg-accent/80"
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
        {/* <Link to="/" className="text-xl font-bold text-primary">
          FitNexus
        </Link> */}
        <Logo />
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">{navLinks}</div>

        {/* User Auth / Profile */}
        <div className="hidden md:flex items-center gap-4">{sideNaveLinks}</div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-base-100 px-4 py-2 space-y-2">
          <div className="flex flex-col">{navLinks}</div>
          <div className="mt-4">{sideNaveLinks}</div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
