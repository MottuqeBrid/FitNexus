import { Link, NavLink } from "react-router";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";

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

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-primary">
          FitNexus
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">{navLinks}</div>

        {/* User Auth / Profile */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <img
                src={user.photoURL}
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-primary object-cover"
              />
              <button
                onClick={handleLogout}
                className=" px-4 py-2 rounded-md btn-accent text-white bg-red-500 hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-primary  px-4 py-2 rounded-md hover:bg-primary/90"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 py-2 space-y-2">
          <div className="flex flex-col">{navLinks}</div>
          <div className="mt-4">
            {user ? (
              <div className="flex items-center gap-3">
                <img
                  src={user.photoURL}
                  alt="Profile"
                  className="w-10 h-10 rounded-full border-2 border-primary"
                />
                <button
                  onClick={handleLogout}
                  className="bg-accent text-white px-4 py-2 rounded-md hover:bg-red-600 w-full"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="block bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
