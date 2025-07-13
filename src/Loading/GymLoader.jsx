import React from "react";

const GymLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300">
      <div className="flex flex-col items-center gap-6 text-center">
        {/* Animated Dumbbell */}
        <div className="relative">
          <div className="flex items-center justify-center">
            {/* Left Weight */}
            <div className="w-8 h-12 bg-gradient-to-b from-primary to-primary-focus rounded-lg animate-bounce-slow shadow-lg"></div>

            {/* Bar */}
            <div className="w-20 h-3 bg-gradient-to-r from-secondary to-secondary-focus rounded-full mx-2 animate-pulse shadow-md"></div>

            {/* Right Weight */}
            <div className="w-8 h-12 bg-gradient-to-b from-primary to-primary-focus rounded-lg animate-bounce-slow animation-delay-200 shadow-lg"></div>
          </div>

          {/* Spinning Ring */}
          <div className="absolute -top-2 -left-2 w-24 h-16">
            <div className="w-full h-full border-4 border-accent/30 border-t-accent rounded-full animate-spin"></div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-base-300 rounded-full overflow-hidden shadow-inner">
          <div className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full animate-progress"></div>
        </div>

        {/* Text Content */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-pulse">
            Loading FitNexus...
          </h2>
          <p className="text-base-content/70 font-medium animate-fade-in">
            Warming up your muscles 💪
          </p>
        </div>

        {/* Floating Dots */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-secondary rounded-full animate-bounce animation-delay-200"></div>
          <div className="w-3 h-3 bg-accent rounded-full animate-bounce animation-delay-400"></div>
        </div>

        {/* Pulse Circle */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 border border-primary/10 rounded-full animate-ping"></div>
          <div className="absolute w-80 h-80 border border-secondary/10 rounded-full animate-ping animation-delay-1000"></div>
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
            transform: translateY(-10px);
          }
        }

        @keyframes progress {
          0% {
            width: 0%;
            transform: translateX(-100%);
          }
          50% {
            width: 60%;
          }
          100% {
            width: 100%;
            transform: translateX(0%);
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 1.5s ease-in-out infinite;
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

        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
};

export default GymLoader;
