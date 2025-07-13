import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* 404 Large Text */}
        <div className="relative mb-8">
          <h1 className="text-9xl md:text-[12rem] font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent opacity-90 leading-none">
            404
          </h1>

          {/* Floating Elements */}
          <div className="absolute top-0 left-1/4 w-8 h-8 bg-primary/20 rounded-full animate-bounce animation-delay-200"></div>
          <div className="absolute top-1/4 right-1/4 w-6 h-6 bg-secondary/20 rounded-full animate-bounce animation-delay-400"></div>
          <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-accent/20 rounded-full animate-bounce animation-delay-600"></div>
        </div>

        {/* Error Message */}
        <div className="mb-8 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-base-content">
            Oops! Page Not Found
          </h2>
          <p className="text-lg text-base-content/70 max-w-md mx-auto">
            The page you're looking for seems to have wandered off. Don't worry,
            even the best fitness routines need a rest day!
          </p>
        </div>

        {/* Animated Dumbbell */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-8 bg-gradient-to-b from-primary to-primary-focus rounded animate-bounce-slow"></div>
            <div className="w-12 h-2 bg-gradient-to-r from-secondary to-secondary-focus rounded-full"></div>
            <div className="w-6 h-8 bg-gradient-to-b from-primary to-primary-focus rounded animate-bounce-slow animation-delay-200"></div>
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
            Go to Home
          </Link>

          <button
            onClick={() => window.history.back()}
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
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Go Back
          </button>
        </div>

        {/* Background Decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-10 w-32 h-32 border border-primary/10 rounded-full animate-ping animation-delay-1000"></div>
          <div className="absolute bottom-1/4 right-10 w-24 h-24 border border-secondary/10 rounded-full animate-ping animation-delay-1500"></div>
          <div className="absolute top-3/4 left-1/4 w-16 h-16 border border-accent/10 rounded-full animate-ping animation-delay-2000"></div>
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

        .animation-delay-600 {
          animation-delay: 0.6s;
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

export default NotFound;
