import React from "react";

const GymLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-base-100">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative">
          {/* Dumbbell Icon Animation */}
          <div className="w-16 h-2 bg-primary animate-pulse rounded-full"></div>
          <div className="w-8 h-8 border-4 border-primary border-t-transparent animate-spin rounded-full mt-4"></div>
        </div>
        <h2 className="text-lg font-bold text-primary">Loading FitNexus...</h2>
        <p className="text-sm text-gray-500">Warming up your muscles 💪</p>
      </div>
    </div>
  );
};

export default GymLoader;
