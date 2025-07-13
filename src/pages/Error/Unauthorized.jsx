import React from "react";
import { FaLock, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router";

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300 flex items-center justify-center p-4">
      <div className="text-center max-w-lg mx-auto">
        {/* Animated Lock Icon */}
        <div className="relative mb-8">
          <div className="relative inline-block">
            <FaShieldAlt className="text-8xl text-error/20 absolute -top-2 -left-2 animate-pulse" />
            <FaLock className="text-6xl text-error relative z-10 animate-bounce-slow" />
          </div>

          {/* Floating Elements */}
          <div className="absolute top-0 left-1/4 w-6 h-6 bg-error/20 rounded-full animate-bounce animation-delay-200"></div>
          <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-warning/20 rounded-full animate-bounce animation-delay-400"></div>
        </div>

        {/* Error Content */}
        <div className="bg-base-100 p-8 rounded-2xl shadow-xl border border-base-300 mb-6">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-error to-warning bg-clip-text text-transparent">
            Access Denied
          </h1>
          <p className="text-lg text-base-content/70 mb-6 leading-relaxed">
            You don't have permission to access this page. Please log in with
            proper credentials or contact an administrator.
          </p>

          {/* Status Code */}
          <div className="inline-block bg-error/10 text-error px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Error 403 - Forbidden
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/"
            className="btn btn-primary btn-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Go Home
          </Link>

          <Link
            to="/login"
            className="btn btn-outline btn-lg px-8 py-3 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
            Login
          </Link>

          <button
            onClick={() => window.history.back()}
            className="btn btn-ghost btn-lg px-8 py-3 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Go Back
          </button>
        </div>

        {/* Background Decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-10 w-32 h-32 border border-error/10 rounded-full animate-ping animation-delay-1000"></div>
          <div className="absolute bottom-1/4 right-10 w-24 h-24 border border-warning/10 rounded-full animate-ping animation-delay-1500"></div>
          <div className="absolute top-3/4 left-1/4 w-16 h-16 border border-error/5 rounded-full animate-ping animation-delay-2000"></div>
        </div>
      </div>

      {/* Custom CSS Animations */}
      <style jsx>{`
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-1500 {
          animation-delay: 1.5s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default Unauthorized;
