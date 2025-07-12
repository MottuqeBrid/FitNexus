import { useForm, Controller } from "react-hook-form";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import { motion as Motion } from "framer-motion";
import Select from "react-select";
import Swal from "sweetalert2";
import { useMutation } from "@tanstack/react-query";

const skillOptions = ["Yoga", "Cardio", "Strength", "HIIT", "Zumba"];
const dayOptions = [
  { value: "Sun", label: "Sun" },
  { value: "Mon", label: "Mon" },
  { value: "Tue", label: "Tue" },
  { value: "Wed", label: "Wed" },
  { value: "Thu", label: "Thu" },
  { value: "Fri", label: "Fri" },
  { value: "Sat", label: "Sat" },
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
      className="max-w-2xl mx-auto p-6 bg-base-200 rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Become a Trainer</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name */}
        <input
          type="text"
          {...register("fullName", { required: true })}
          placeholder="Full Name"
          className="input input-bordered w-full"
        />
        {errors.fullName && <p className="text-red-500">Name is required</p>}

        {/* Email */}
        <input
          type="email"
          {...register("email")}
          className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
          readOnly
        />

        {/* Age */}
        <input
          type="number"
          {...register("age", { required: true })}
          placeholder="Age"
          className="input input-bordered w-full"
        />
        {errors.age && <p className="text-red-500">Age is required</p>}

        {/* Photo URL */}
        <input
          type="text"
          {...register("photoURL")}
          placeholder="Profile Image URL"
          className="input input-bordered w-full"
        />

        {/* Image Preview */}
        {showPreview && (
          <img
            src={photoURL}
            alt="Preview"
            className="w-20 h-20 rounded-full object-cover border-2 border-primary"
          />
        )}

        {/* Skills */}
        <div>
          <label className="font-semibold block mb-1">Skills</label>
          <div className="grid grid-cols-2 gap-2">
            {skillOptions.map((skill) => (
              <label key={skill} className="flex items-center gap-2">
                <input type="checkbox" value={skill} {...register("skills")} />
                {skill}
              </label>
            ))}
          </div>
        </div>

        {/* Available Days */}
        <div>
          <label className="font-semibold block mb-1">Available Days</label>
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
              />
            )}
          />
          {errors.availableDays && (
            <p className="text-red-500">Please select days</p>
          )}
        </div>
        

        {/* Available Time */}
        <input
          type="text"
          {...register("availableTime", { required: true })}
          placeholder="Available time (e.g. 10 AM - 1 PM)"
          className="input input-bordered w-full"
        />
        {errors.availableTime && (
          <p className="text-red-500">This field is required</p>
        )}

        {/* Extra Info */}
        <textarea
          {...register("extraInfo")}
          placeholder="Other info..."
          className="textarea textarea-bordered w-full"
        />

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Submitting..." : "Apply as Trainer"}
        </button>
      </form>
    </Motion.div>
  );
};

export default BeATrainer;
