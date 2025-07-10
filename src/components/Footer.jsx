import { Typography } from "@material-tailwind/react";
import Logo from "./Logo/Logo";
import useAuth from "../hooks/useAuth";
import { NavLink } from "react-router";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGithub,
  FaTiktok,
} from "react-icons/fa";

const currentYear = new Date().getFullYear();

export function FooterWithSocialLinks() {
  const { user } = useAuth();
  const links = (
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
    <footer className="relative w-full">
      <div className="mx-auto w-full max-w-7xl px-8">
        <div className="grid grid-cols-1 justify-between gap-4 md:grid-cols-2">
          <Typography variant="h5" className="mb-6 space-y-2">
            <Logo />
            <p className="font-medium opacity-70">
              FitNexus is your all-in-one fitness companion, offering expert
              trainers, personalized workouts, and community support to help you
              achieve your health and wellness goals.
            </p>
          </Typography>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">{links}</div>
            <div className="">
              <h3>Contact Us</h3>
              <p className="text-sm text-blue-gray-600">
                Email: mottuqebrid@gmail.com
              </p>
              <p className="text-sm text-blue-gray-600">
                Phone: +8801308133343
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 flex w-full flex-col items-center justify-center border-t border-blue-gray-50 py-4 md:flex-row md:justify-between">
          <Typography
            variant="small"
            className="mb-4 text-center font-normal text-blue-gray-900 md:mb-0"
          >
            &copy; {currentYear} <span className="font-semibold">FitNexus</span>
            . All rights reserved.
          </Typography>
          <div className="flex gap-4 text-blue-gray-900 sm:justify-center">
            <div className="flex gap-4">
              <a
                href="https://facebook.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF
                  size={24}
                  className="text-gray-600 hover:text-accent transition"
                />
              </a>
              <a
                href="https://instagram.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram
                  size={24}
                  className="text-gray-600 hover:text-accent transition"
                />
              </a>
              <a
                href="https://twitter.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
              >
                <FaTwitter
                  size={24}
                  className="text-gray-600 hover:text-accent transition"
                />
              </a>
              <a
                href="https://github.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub
                  size={24}
                  className="text-gray-600 hover:text-accent transition"
                />
              </a>
              <a
                href="https://tiktok.com/@yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <FaTiktok
                  size={24}
                  className="text-gray-600 hover:text-accent transition"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
