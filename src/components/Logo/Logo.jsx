import React from "react";
import { Link } from "react-router";

const Logo = ({ className = "text-2xl md:text-3xl font-bold text-accent" }) => {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      {/* You can replace the emoji with a gym icon or SVG later */}
      <span role="img" aria-label="dumbbell">
        🏋️‍♂️
      </span>
      <span>FitNexus</span>
    </Link>
  );
};

export default Logo;
