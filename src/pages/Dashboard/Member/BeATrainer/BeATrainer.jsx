import { useForm, Controller } from "react-hook-form";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import { motion as Motion } from "framer-motion";
import Select from "react-select";
import Swal from "sweetalert2";
import { useMutation } from "@tanstack/react-query";

// Custom styles for React Select
const selectStyles = {
  control: (provided, state) => ({
    ...provided,
    borderColor: state.isFocused ? "#3B82F6" : "#D1D5DB",
    boxShadow: state.isFocused ? "0 0 0 1px #3B82F6" : "none",
    "&:hover": {
      borderColor: "#3B82F6",
    },
    padding: "2px",
    borderRadius: "0.5rem",
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#3B82F6"
      : state.isFocused
      ? "#EBF4FF"
      : "white",
    color: state.isSelected ? "white" : "#374151",
    "&:hover": {
      backgroundColor: state.isSelected ? "#3B82F6" : "#EBF4FF",
    },
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: "#EBF4FF",
    borderRadius: "0.375rem",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: "#1E40AF",
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: "#1E40AF",
    "&:hover": {
      backgroundColor: "#3B82F6",
      color: "white",
    },
  }),
};

const skillOptions = [
  { value: "Yoga", label: "Yoga" },
  { value: "Cardio", label: "Cardio" },
  { value: "Strength", label: "Strength" },
  { value: "HIIT", label: "HIIT" },
  { value: "Zumba", label: "Zumba" },
  { value: "Pilates", label: "Pilates" },
  { value: "CrossFit", label: "CrossFit" },
  { value: "Boxing", label: "Boxing" },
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
      className="max-w-4xl mx-auto p-6 bg-base-100 rounded-lg shadow-lg"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Become a Trainer
        </h2>
        <p className="text-gray-600">
          Join our team of professional fitness trainers
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Personal Information Section */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                {...register("fullName", { required: "Full name is required" })}
                className="input input-bordered w-full"
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                {...register("email")}
                className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
                readOnly
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age *
              </label>
              <input
                type="number"
                {...register("age", {
                  required: "Age is required",
                  min: { value: 18, message: "Must be at least 18 years old" },
                  max: { value: 65, message: "Must be under 65 years old" },
                })}
                className="input input-bordered w-full"
                placeholder="Enter your age"
              />
              {errors.age && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.age.message}
                </p>
              )}
            </div>

            {/* Years of Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Years of Experience *
              </label>
              <input
                type="number"
                {...register("yearsOfExperience", {
                  required: "Years of experience is required",
                  min: { value: 0, message: "Cannot be negative" },
                })}
                className="input input-bordered w-full"
                placeholder="Enter years of experience"
              />
              {errors.yearsOfExperience && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.yearsOfExperience.message}
                </p>
              )}
            </div>
          </div>

          {/* Photo URL */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Profile Image URL
            </label>
            <input
              type="url"
              {...register("photoURL")}
              className="input input-bordered w-full"
              placeholder="Enter profile image URL"
            />
            {/* Image Preview */}
            {showPreview && (
              <div className="mt-3">
                <img
                  src={photoURL}
                  alt="Profile Preview"
                  className="w-24 h-24 rounded-full object-cover border-4 border-primary shadow-md"
                />
              </div>
            )}
          </div>
        </div>

        {/* Professional Information Section */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
            Professional Information
          </h3>

          {/* Skills */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skills & Expertise *
            </label>{" "}
            <Controller
              control={control}
              name="skills"
              rules={{ required: "Please select at least one skill" }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={skillOptions}
                  isMulti
                  styles={selectStyles}
                  className="react-select-container"
                  classNamePrefix="select"
                  placeholder="Select your skills..."
                />
              )}
            />
            {errors.skills && (
              <p className="text-red-500 text-sm mt-1">
                {errors.skills.message}
              </p>
            )}
          </div>

          {/* Specialization */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Specialization *
            </label>
            <input
              type="text"
              {...register("specialization", {
                required: "Specialization is required",
              })}
              className="input input-bordered w-full"
              placeholder="e.g., Weight Loss, Muscle Building, Rehabilitation"
            />
            {errors.specialization && (
              <p className="text-red-500 text-sm mt-1">
                {errors.specialization.message}
              </p>
            )}
          </div>

          {/* Certifications */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Certifications *
            </label>
            <textarea
              {...register("certifications", {
                required: "Certifications are required",
              })}
              className="textarea textarea-bordered w-full h-24"
              placeholder="List your fitness certifications (e.g., NASM-CPT, ACE, ACSM)"
            />
            {errors.certifications && (
              <p className="text-red-500 text-sm mt-1">
                {errors.certifications.message}
              </p>
            )}
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Professional Bio *
            </label>
            <textarea
              {...register("bio", {
                required: "Bio is required",
                minLength: {
                  value: 50,
                  message: "Bio must be at least 50 characters",
                },
              })}
              className="textarea textarea-bordered w-full h-32"
              placeholder="Tell us about your fitness journey, training philosophy, and what makes you unique as a trainer..."
            />
            {errors.bio && (
              <p className="text-red-500 text-sm mt-1">{errors.bio.message}</p>
            )}
          </div>
        </div>

        {/* Availability Section */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
            Availability
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Available Days */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Available Days *
              </label>
              <Controller
                control={control}
                name="availableDays"
                rules={{ required: "Please select available days" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={dayOptions}
                    isMulti
                    styles={selectStyles}
                    className="react-select-container"
                    classNamePrefix="select"
                    placeholder="Select available days..."
                  />
                )}
              />
              {errors.availableDays && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.availableDays.message}
                </p>
              )}
            </div>

            {/* Available Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Available Time Range *
              </label>
              <input
                type="text"
                {...register("availableTime", {
                  required: "Available time is required",
                })}
                className="input input-bordered w-full"
                placeholder="e.g., 10:00 AM - 6:00 PM"
              />
              {errors.availableTime && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.availableTime.message}
                </p>
              )}
            </div>
          </div>

          {/* Available Slots */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Time Slots
            </label>
            <Controller
              control={control}
              name="availableSlots"
              render={({ field }) => (
                <Select
                  {...field}
                  options={timeSlotOptions}
                  isMulti
                  styles={selectStyles}
                  className="react-select-container"
                  classNamePrefix="select"
                  placeholder="Select preferred time slots..."
                />
              )}
            />
          </div>
        </div>

        {/* Social Links Section */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
            Social Media & Online Presence
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Facebook */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Facebook Profile
              </label>
              <input
                type="url"
                {...register("socialLinks.facebook")}
                className="input input-bordered w-full"
                placeholder="https://facebook.com/username"
              />
            </div>

            {/* Instagram */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Instagram Profile
              </label>
              <input
                type="url"
                {...register("socialLinks.instagram")}
                className="input input-bordered w-full"
                placeholder="https://instagram.com/username"
              />
            </div>

            {/* Twitter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Twitter Profile
              </label>
              <input
                type="url"
                {...register("socialLinks.twitter")}
                className="input input-bordered w-full"
                placeholder="https://twitter.com/username"
              />
            </div>

            {/* LinkedIn */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                LinkedIn Profile
              </label>
              <input
                type="url"
                {...register("socialLinks.linkedin")}
                className="input input-bordered w-full"
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            {/* Website */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Personal Website
              </label>
              <input
                type="url"
                {...register("socialLinks.website")}
                className="input input-bordered w-full"
                placeholder="https://your-website.com"
              />
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
            Additional Information
          </h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              {...register("extraInfo")}
              className="textarea textarea-bordered w-full h-24"
              placeholder="Any additional information you'd like to share (optional)..."
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center pt-4">
          <button
            type="submit"
            className="btn btn-primary btn-lg px-12"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <span className="loading loading-spinner loading-sm mr-2"></span>
                Submitting Application...
              </>
            ) : (
              "Submit Trainer Application"
            )}
          </button>
        </div>
      </form>
    </Motion.div>
  );
};

export default BeATrainer;
