import { useState } from "react";
import { Link, useLocation } from "react-router";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserGraduate,
  FaClipboardList,
  FaDumbbell,
  FaCalendarAlt,
  FaChartPie,
  FaEnvelope,
  FaUser,
  FaBookOpen,
  FaHistory,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaPlus,
  FaEdit,
  FaEye,
  FaStar,
  FaComments,
} from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import useUserRole from "../../../hooks/useUserRole";
import "./SideNavigation.css";

const SideNavigation = () => {
  const { user, logout } = useAuth();
  const { role: userRole, loading: isLoading } = useUserRole();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Navigation items based on user role
  const getNavigationItems = () => {
    const commonItems = [
      // {
      //   path: "/dashboard",
      //   name: "Dashboard Home",
      //   icon: FaTachometerAlt,
      //   color: "text-blue-500",
      // },
    ];

    if (userRole === "admin") {
      return [
        ...commonItems,
        {
          path: "/dashboard/newsletter-subscribers",
          name: "Newsletter Subscribers",
          icon: FaEnvelope,
          color: "text-green-500",
        },
        {
          path: "/dashboard/all-trainers",
          name: "All Trainers",
          icon: FaUserGraduate,
          color: "text-purple-500",
        },
        {
          path: "/dashboard/users",
          name: "All Users",
          icon: FaUsers,
          color: "text-orange-500",
        },
        {
          path: "/dashboard/balance",
          name: "Balance",
          icon: FaChartPie,
          color: "text-emerald-500",
        },
        {
          path: "/dashboard/add-class",
          name: "Add New Class",
          icon: FaPlus,
          color: "text-indigo-500",
        },
        {
          path: "/dashboard/add-forum",
          name: "Add New Forum",
          icon: FaComments,
          color: "text-pink-500",
        },
      ];
    }

    if (userRole === "trainer") {
      return [
        ...commonItems,
        {
          path: "/dashboard/manage-slots",
          name: "Manage Slots",
          icon: FaCalendarAlt,
          color: "text-blue-600",
        },
        {
          path: "/dashboard/add-slot",
          name: "Add New Slot",
          icon: FaPlus,
          color: "text-green-600",
        },
        {
          path: "/dashboard/add-forum",
          name: "Add New Forum",
          icon: FaComments,
          color: "text-pink-500",
        },
        {
          path: "/dashboard/my-classes",
          name: "My Classes",
          icon: FaDumbbell,
          color: "text-purple-600",
        },
      ];
    }

    if (userRole === "member") {
      return [
        ...commonItems,
        {
          path: "/dashboard/activity-log",
          name: "Activity Log",
          icon: FaHistory,
          color: "text-yellow-500",
        },
        {
          path: "/dashboard/profile",
          name: "Profile",
          icon: FaUser,
          color: "text-blue-500",
        },
        {
          path: "/dashboard/booked-trainer",
          name: "Booked Trainers",
          icon: FaBookOpen,
          color: "text-green-500",
        },
        {
          path: "/dashboard/be-a-trainer",
          name: "Be A Trainer",
          icon: FaStar,
          color: "text-purple-500",
        },
      ];
    }

    return commonItems;
  };

  const navigationItems = getNavigationItems();

  const isActiveLink = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  if (isLoading) {
    return (
      <div className="lg:w-64 w-16 bg-base-200 min-h-screen flex items-center justify-center">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleMobileMenu}
        ></div>
      )}

      {/* Mobile Menu Toggle Button */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-4 left-4 z-50 btn btn-primary btn-sm"
      >
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Side Navigation */}
      <div
        className={`
          fixed lg:relative top-0 left-0 z-40 h-full
          w-64 lg:w-64 
          bg-base-200 shadow-lg
          transform transition-transform duration-300 ease-in-out
          ${
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
          flex flex-col
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-base-300">
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img
                  src={user?.photoURL || "/default-avatar.jpg"}
                  alt={user?.displayName || "User"}
                  onError={(e) => {
                    e.target.src = "/default-avatar.jpg";
                  }}
                />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">
                {user?.displayName || "User"}
              </h3>
              <div className="flex items-center gap-1">
                <span
                  className={`
                  badge badge-sm 
                  ${
                    userRole === "admin"
                      ? "badge-error"
                      : userRole === "trainer"
                      ? "badge-warning"
                      : "badge-info"
                  }
                `}
                >
                  {userRole || "member"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto nav-scrollbar">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = isActiveLink(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`
                  nav-link flex items-center gap-3 p-3 rounded-lg transition-all duration-200
                  hover:bg-base-300 hover:scale-105 hover:shadow-md
                  ${
                    isActive
                      ? "active bg-primary text-primary-content shadow-md border-l-4 border-primary-content"
                      : "text-base-content hover:text-primary"
                  }
                `}
              >
                <IconComponent
                  className={`text-lg transition-colors ${
                    isActive ? "text-primary-content" : item.color
                  }`}
                />
                <span className="font-medium text-sm truncate">
                  {item.name}
                </span>
                {isActive && (
                  <div className="ml-auto">
                    <div className="w-2 h-2 bg-primary-content rounded-full animate-pulse"></div>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-base-300 space-y-2">
          {/* Settings Link */}
          <Link
            to="/dashboard/settings"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg transition-all duration-200 hover:bg-base-300 text-base-content hover:text-primary"
          >
            <FaCog className="text-lg text-gray-500" />
            <span className="font-medium text-sm">Settings</span>
          </Link>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 hover:bg-error hover:text-error-content text-base-content"
          >
            <FaSignOutAlt className="text-lg text-red-500" />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>

        {/* Role Badge at Bottom */}
        {/* <div className="p-4 bg-gradient-to-r from-base-300 to-base-200">
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-2">Current Role</p>
            <div
              className={`
              role-badge badge badge-lg font-bold tracking-wider
              ${
                userRole === "admin"
                  ? "badge-error shadow-lg"
                  : userRole === "trainer"
                  ? "badge-warning shadow-lg"
                  : "badge-info shadow-lg"
              }
            `}
            >
              ⭐ {userRole?.toUpperCase() || "MEMBER"}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {userRole === "admin"
                ? "Full Access"
                : userRole === "trainer"
                ? "Manage Classes"
                : "Basic Access"}
            </p>
          </div>
        </div> */}
      </div>

      {/* Content Spacer for Desktop */}
      <div className="hidden lg:block w-64 flex-shrink-0"></div>
    </>
  );
};

export default SideNavigation;
