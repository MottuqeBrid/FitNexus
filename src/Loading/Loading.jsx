import React from "react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300">
      <div className="flex flex-col items-center gap-6 text-center">
        {/* Main Spinner */}
        <div className="relative">
          {/* Outer Ring */}
          <div className="w-20 h-20 border-4 border-primary/20 rounded-full animate-spin">
            <div className="w-full h-full border-4 border-transparent border-t-primary rounded-full animate-spin-slow"></div>
          </div>

          {/* Inner Ring */}
          <div className="absolute inset-2 w-12 h-12 border-4 border-secondary/30 border-b-secondary rounded-full animate-spin-reverse"></div>

          {/* Center Dot */}
          <div className="absolute inset-1/2 w-2 h-2 bg-accent rounded-full animate-pulse transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-secondary rounded-full animate-bounce animation-delay-200"></div>
          <div className="w-3 h-3 bg-accent rounded-full animate-bounce animation-delay-400"></div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-pulse">
            Loading...
          </h2>
          <p className="text-base-content/60 text-sm animate-fade-in">
            Please wait a moment
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-48 h-1 bg-base-300 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full animate-progress"></div>
        </div>

        {/* Background Pulse */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 border border-primary/5 rounded-full animate-ping"></div>
          <div className="absolute w-48 h-48 border border-secondary/5 rounded-full animate-ping animation-delay-500"></div>
        </div>
      </div>

      {/* Custom CSS Animations */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes progress {
          0% {
            width: 0%;
            transform: translateX(-100%);
          }
          50% {
            width: 70%;
          }
          100% {
            width: 100%;
            transform: translateX(0%);
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0.5;
            transform: translateY(5px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 2s linear infinite;
        }

        .animate-spin-reverse {
          animation: spin-reverse 1.5s linear infinite;
        }

        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 2s ease-in-out infinite alternate;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
        }
      `}</style>
    </div>
  );
};

export default Loading;
