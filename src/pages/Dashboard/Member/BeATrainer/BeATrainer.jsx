import { useForm, Controller } from "react-hook-form";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import { motion as Motion } from "framer-motion";
import Select from "react-select";
import Swal from "sweetalert2";
import { useMutation } from "@tanstack/react-query";
import {
  FaUser,
  FaEnvelope,
  FaBirthdayCake,
  FaImage,
  FaDumbbell,
  FaCalendarAlt,
  FaClock,
  FaGraduationCap,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGlobe,
  FaInfoCircle,
  FaStar,
} from "react-icons/fa";

const skillOptions = [
  { value: "Yoga", label: "Yoga" },
  { value: "Cardio", label: "Cardio" },
  { value: "Strength", label: "Strength Training" },
  { value: "HIIT", label: "HIIT" },
  { value: "Zumba", label: "Zumba" },
  { value: "Pilates", label: "Pilates" },
  { value: "CrossFit", label: "CrossFit" },
  { value: "Boxing", label: "Boxing" },
  { value: "Swimming", label: "Swimming" },
  { value: "Cycling", label: "Cycling" },
];

const dayOptions = [
  { value: "Sunday", label: "Sunday" },
  { value: "Monday", label: "Monday" },
  { value: "Tuesday", label: "Tuesday" },
  { value: "Wednesday", label: "Wednesday" },
  { value: "Thursday", label: "Thursday" },
  { value: "Friday", label: "Friday" },
  { value: "Saturday", label: "Saturday" },
];

const timeSlotOptions = [
  { value: "6:00 AM - 8:00 AM", label: "6:00 AM - 8:00 AM" },
  { value: "8:00 AM - 10:00 AM", label: "8:00 AM - 10:00 AM" },
  { value: "10:00 AM - 12:00 PM", label: "10:00 AM - 12:00 PM" },
  { value: "12:00 PM - 2:00 PM", label: "12:00 PM - 2:00 PM" },
  { value: "2:00 PM - 4:00 PM", label: "2:00 PM - 4:00 PM" },
  { value: "4:00 PM - 6:00 PM", label: "4:00 PM - 6:00 PM" },
  { value: "6:00 PM - 8:00 PM", label: "6:00 PM - 8:00 PM" },
  { value: "8:00 PM - 10:00 PM", label: "8:00 PM - 10:00 PM" },
];

const BeATrainer = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: user?.displayName || "",
      email: user?.email || "",
      age: "",
      photoURL: user?.photoURL || "",
      skills: [],
      availableDays: [],
      availableTime: "",
      availableSlots: [],
      yearsOfExperience: "",
      bio: "",
      certifications: "",
      specialization: "",
      socialLinks: {
        facebook: "",
        instagram: "",
        twitter: "",
        linkedin: "",
        website: "",
      },
      extraInfo: "",
    },
  });

  // Watch photoURL to update preview image
  const photoURL = watch("photoURL");
  const showPreview = photoURL?.startsWith("http");

  // Tanstack Query Mutation
  const mutation = useMutation({
    mutationFn: (data) =>
      axiosSecure.post("/trainers/apply", {
        ...data,
        status: "pending",
        appliedAt: new Date(),
      }),
    onSuccess: () => {
      Swal.fire("Success", "Application submitted!", "success");
      reset();
      // Optionally, redirect or perform other actions
    },
    onError: () => {
      Swal.fire("Error", "Something went wrong", "error");
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <Motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-6 bg-base-200 rounded-lg shadow-md"
    >
      <h2 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2">
        <FaDumbbell className="text-primary" />
        Become a Trainer
      </h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Personal Information Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2">
            <FaUser className="text-primary" />
            Personal Information
          </h3>

          {/* Full Name */}
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              {...register("fullName", { required: true })}
              placeholder="Full Name"
              className="input input-bordered w-full pl-10"
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">Name is required</p>
            )}
          </div>

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              {...register("email")}
              className="input input-bordered w-full pl-10 bg-gray-100 cursor-not-allowed"
              readOnly
            />
          </div>

          {/* Age */}
          <div className="relative">
            <FaBirthdayCake className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="number"
              {...register("age", { required: true, min: 18, max: 70 })}
              placeholder="Age"
              className="input input-bordered w-full pl-10"
            />
            {errors.age && (
              <p className="text-red-500 text-sm mt-1">
                Age is required (18-70)
              </p>
            )}
          </div>

          {/* Photo URL */}
          <div className="relative">
            <FaImage className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="url"
              {...register("photoURL", {})}
              placeholder="Profile Image URL"
              className="input input-bordered w-full pl-10"
            />
            {errors.photoURL && (
              <p className="text-red-500 text-sm mt-1">
                {errors.photoURL.message}
              </p>
            )}
          </div>

          {/* Image Preview */}
          {showPreview && (
            <div className="flex justify-center">
              <img
                src={photoURL}
                alt="Preview"
                className="w-24 h-24 rounded-full object-cover border-4 border-primary shadow-lg"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
          )}

          {/* Years of Experience */}
          <div className="relative">
            <FaGraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="number"
              {...register("yearsOfExperience", {
                required: true,
                min: 0,
                max: 50,
              })}
              placeholder="Years of Experience"
              className="input input-bordered w-full pl-10"
            />
            {errors.yearsOfExperience && (
              <p className="text-red-500 text-sm mt-1">
                Experience is required
              </p>
            )}
          </div>

          {/* Bio */}
          <div>
            <label className="label">
              <span className="label-text font-semibold flex items-center gap-2">
                <FaInfoCircle className="text-primary" />
                Bio
              </span>
            </label>
            <textarea
              {...register("bio", { required: true, minLength: 50 })}
              placeholder="Tell us about yourself and your fitness journey..."
              className="textarea textarea-bordered w-full h-24"
            />
            {errors.bio && (
              <p className="text-red-500 text-sm mt-1">
                Bio is required (minimum 50 characters)
              </p>
            )}
          </div>

          {/* Certifications */}
          <div>
            <label className="label">
              <span className="label-text font-semibold flex items-center gap-2">
                <FaStar className="text-primary" />
                Certifications
              </span>
            </label>
            <textarea
              {...register("certifications", { required: true })}
              placeholder="List your certifications (e.g., NASM-CPT, ACE, ACSM)..."
              className="textarea textarea-bordered w-full h-20"
            />
            {errors.certifications && (
              <p className="text-red-500 text-sm mt-1">
                Certifications are required
              </p>
            )}
          </div>

          {/* Specialization */}
          <div className="relative">
            <FaDumbbell className="absolute left-3 top-4 text-gray-400" />
            <textarea
              {...register("specialization")}
              placeholder="Your specialization or focus area..."
              className="textarea textarea-bordered w-full pl-10"
            />
          </div>
        </div>

        {/* Professional Information Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2">
            <FaDumbbell className="text-primary" />
            Professional Information
          </h3>{" "}
          {/* Skills */}
          <div>
            <label className="label">
              <span className="label-text font-semibold flex items-center gap-2">
                <FaDumbbell className="text-primary" />
                Skills & Expertise
              </span>
            </label>
            <Controller
              control={control}
              name="skills"
              rules={{ required: true }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={skillOptions}
                  isMulti
                  className="react-select-container"
                  classNamePrefix="select"
                  placeholder="Select your skills..."
                />
              )}
            />
            {errors.skills && (
              <p className="text-red-500 text-sm mt-1">
                Please select at least one skill
              </p>
            )}
          </div>
          {/* Available Days */}
          <div>
            <label className="label">
              <span className="label-text font-semibold flex items-center gap-2">
                <FaCalendarAlt className="text-primary" />
                Available Days
              </span>
            </label>
            <Controller
              control={control}
              name="availableDays"
              rules={{ required: true }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={dayOptions}
                  isMulti
                  className="react-select-container"
                  classNamePrefix="select"
                  placeholder="Select available days..."
                />
              )}
            />
            {errors.availableDays && (
              <p className="text-red-500 text-sm mt-1">
                Please select available days
              </p>
            )}
          </div>
          {/* Available Time */}
          <div className="relative">
            <FaClock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              {...register("availableTime", { required: true })}
              placeholder="Available time (e.g. 10:00 AM - 1:00 PM)"
              className="input input-bordered w-full pl-10"
            />
            {errors.availableTime && (
              <p className="text-red-500 text-sm mt-1">
                Available time is required
              </p>
            )}
          </div>
          {/* Available Slots */}
          <div>
            <label className="label">
              <span className="label-text font-semibold flex items-center gap-2">
                <FaClock className="text-primary" />
                Preferred Time Slots
              </span>
            </label>
            <Controller
              control={control}
              name="availableSlots"
              render={({ field }) => (
                <Select
                  {...field}
                  options={timeSlotOptions}
                  isMulti
                  className="react-select-container"
                  classNamePrefix="select"
                  placeholder="Select preferred time slots..."
                />
              )}
            />
          </div>
          {/* Social Links Section */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-lg">
                Social Links
              </span>
            </label>
            <div className="space-y-3">
              {/* Facebook */}
              <div className="relative">
                <FaFacebook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600" />
                <input
                  type="url"
                  {...register("socialLinks.facebook")}
                  placeholder="Facebook profile URL"
                  className="input input-bordered w-full pl-10"
                />
              </div>

              {/* Instagram */}
              <div className="relative">
                <FaInstagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-600" />
                <input
                  type="url"
                  {...register("socialLinks.instagram")}
                  placeholder="Instagram profile URL"
                  className="input input-bordered w-full pl-10"
                />
              </div>

              {/* Twitter */}
              <div className="relative">
                <FaTwitter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-400" />
                <input
                  type="url"
                  {...register("socialLinks.twitter")}
                  placeholder="Twitter profile URL"
                  className="input input-bordered w-full pl-10"
                />
              </div>

              {/* LinkedIn */}
              <div className="relative">
                <FaLinkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700" />
                <input
                  type="url"
                  {...register("socialLinks.linkedin")}
                  placeholder="LinkedIn profile URL"
                  className="input input-bordered w-full pl-10"
                />
              </div>

              {/* Website */}
              <div className="relative">
                <FaGlobe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600" />
                <input
                  type="url"
                  {...register("socialLinks.website")}
                  placeholder="Personal website URL"
                  className="input input-bordered w-full pl-10"
                />
              </div>
            </div>
          </div>
          {/* Extra Info */}
          <div>
            <label className="label">
              <span className="label-text font-semibold flex items-center gap-2">
                <FaInfoCircle className="text-primary" />
                Additional Information
              </span>
            </label>
            <textarea
              {...register("extraInfo")}
              placeholder="Any additional information you'd like to share..."
              className="textarea textarea-bordered w-full h-20"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="lg:col-span-2">
          <button
            type="submit"
            className="btn btn-primary w-full text-lg py-3 flex items-center justify-center gap-2"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <span className="loading loading-spinner"></span>
                Submitting Application...
              </>
            ) : (
              <>
                <FaDumbbell />
                Apply as Trainer
              </>
            )}
          </button>
        </div>
      </form>
    </Motion.div>
  );
};

export default BeATrainer;
