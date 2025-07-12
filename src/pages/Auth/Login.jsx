import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { motion as Motion } from "framer-motion";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { Link, useLocation, useNavigate } from "react-router";
import GoogleLoginButton from "./GoogleLoginButton";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const { signIn, user: preUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  useEffect(() => {
    if (preUser) {
      // If user is already logged in, redirect to the previous location or home
      navigate(location?.state?.from || "/", { replace: true });
    }
  }, [preUser, location, navigate]);

  const onSubmit = (data) => {
    signIn(data.email, data.password)
      .then((userCredential) => {
        const user = userCredential.user;
        axiosSecure.patch(`/users/update/login`, {
          email: user?.email,
        });
        // ✅ Success Alert
        Swal.fire({
          icon: "success",
          title: "Login Successful!",
          text: `Welcome back, ${user.displayName || user.email}!`,
          timer: 2000,
          showConfirmButton: false,
        });
        navigate(location?.state?.from || "/", { replace: true });
      })
      .catch((error) => {
        console.error("Error logging in:", error);
        // ❌ Error Alert
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: error.message,
        });
      });
  };

  return (
    <Motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen items-center justify-center bg-base-200 p-4"
    >
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-center text-2xl font-bold mb-6">
            Login to Your Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div className="form-control">
              <label className="label" htmlFor="email">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className={`input w-full input-bordered ${
                  errors.email ? "border-error" : ""
                }`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-error text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="form-control relative">
              <label className="label" htmlFor="password">
                <span className="label-text">Password</span>
              </label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                className={`input w-full input-bordered pr-10 ${
                  errors.password ? "border-error" : ""
                }`}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />
              <button
                type="button"
                className="absolute right-3 top-[38px] text-xl text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <HiEyeOff /> : <HiEye />}
              </button>
              {errors.password && (
                <p className="text-error text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="form-control mt-6">
              <button type="submit" className="btn bg-accent text-base w-full">
                Login
              </button>
            </div>
          </form>

          <p className="text-center text-sm mt-4">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-primary underline">
              Register
            </Link>
          </p>
          <GoogleLoginButton />
        </div>
      </div>
    </Motion.div>
  );
};

export default Login;
