import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { motion as Motion } from "framer-motion";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { Link, useLocation, useNavigate } from "react-router";
import GoogleLoginButton from "./GoogleLoginButton";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "./../../hooks/useAxiosSecure";

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [photoPreview, setPhotoPreview] = useState("");
  const { createUser, updateUserInfo, user: preUser } = useAuth();
  const axiosSecure = useAxiosSecure();

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (preUser) {
      // If user is already logged in, redirect to the previous location or home
      navigate(location?.state?.from || "/", { replace: true });
    }
  }, [preUser, location, navigate]);

  const onSubmit = (data) => {
    const { name, email, password, photo } = data;

    // Create user with email and password
    createUser(email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        // Update user info with name and photo URL
        updateUserInfo(name, photo)
          .then(() => {
            const userData = {
              uid: user?.uid,
              name: name,
              email: email,
              photoURL: photo,
              role: "member",
              createdAt: new Date(),
              lastLogin: user?.metadata?.lastSignInTime || new Date(),
            };
            axiosSecure
              .post("/users/register", userData)
              .then((response) => {
                if (response?.data?.userId) {
                  // ✅ Success Alert
                  Swal.fire({
                    icon: "success",
                    title: "Account Created!",
                    text: `Welcome, ${user.displayName || name}!`,
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  reset();
                  navigate(location?.state?.from || "/", { replace: true });
                }
              })
              .catch((error) => {
                console.error("Error creating user:", error);
                // ❌ Error Alert
                Swal.fire({
                  icon: "error",
                  title: "Oops!",
                  text: error.message,
                });
              });
          })
          .catch((error) => {
            console.error(error);
            // ❌ Error Alert
            Swal.fire({
              icon: "error",
              title: "Oops!",
              text: error.message,
            });
          });
      })
      .catch((error) => {
        console.error("Error creating user:", error);
        // ❌ Error Alert
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: error.message,
        });
      });
  };

  const watchPhotoURL = watch("photo", "");

  // live preview on photo URL change
  useEffect(() => {
    setPhotoPreview(watchPhotoURL);
  }, [watchPhotoURL]);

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
            Create an Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Preview */}
            {photoPreview && (
              <div className="flex justify-center">
                <img
                  src={photoPreview}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded-full border mt-2"
                />
              </div>
            )}
            {/* Full Name */}
            <div className="form-control">
              <label className="label" htmlFor="name">
                <span className="label-text">Full Name</span>
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter your full name"
                className={`input input-bordered w-full ${
                  errors.name ? "border-error" : ""
                }`}
                {...register("name", {
                  required: "Name is required",
                })}
              />
              {errors.name && (
                <p className="text-error text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Photo URL */}
            <div className="form-control">
              <label className="label" htmlFor="photo">
                <span className="label-text">Photo URL</span>
              </label>
              <input
                type="url"
                id="photo"
                placeholder="Enter your photo URL"
                className={`input input-bordered w-full ${
                  errors.photo ? "border-error" : ""
                }`}
                {...register("photo", {
                  required: "Photo URL is required",
                })}
              />
              {errors.photo && (
                <p className="text-error text-sm mt-1">
                  {errors.photo.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="form-control">
              <label className="label" htmlFor="email">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className={`input input-bordered w-full ${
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
                className={`input input-bordered w-full pr-10 ${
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
                Register
              </button>
            </div>
          </form>

          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-primary underline">
              Login
            </Link>
          </p>

          <div className="divider">or</div>
          <GoogleLoginButton />
        </div>
      </div>
    </Motion.div>
  );
};

export default Register;
