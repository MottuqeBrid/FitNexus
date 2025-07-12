import { useForm, Controller } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import Select from "react-select";
import { motion as Motion } from "framer-motion";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const dayOptions = [
  { value: "Sun", label: "Sunday" },
  { value: "Mon", label: "Monday" },
  { value: "Tue", label: "Tuesday" },
  { value: "Wed", label: "Wednesday" },
  { value: "Thu", label: "Thursday" },
  { value: "Fri", label: "Friday" },
  { value: "Sat", label: "Saturday" },
];

const AddClass = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();

  const axiosSecure = useAxiosSecure();

  const mutation = useMutation({
    mutationFn: (data) => axiosSecure.post("/classes", data),
    onSuccess: () => {
      Swal.fire("Success!", "Class added successfully", "success");
      reset();
    },
    onError: () => {
      Swal.fire("Error", "Failed to add class", "error");
    },
  });

  const onSubmit = (data) => {
    const classData = {
      ...data,
      selectedDays: data.selectedDays.map((day) => day.value), // Only values
      price: parseFloat(data.price),
      capacity: parseInt(data.capacity),
      status: "pending",
      createdAt: new Date(),
    };
    mutation.mutate(classData);
  };

  return (
    <Motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-xl mx-auto p-6 bg-base-200 rounded-lg"
    >
      <h2 className="text-2xl font-bold text-center mb-6">Add New Class</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Class Name */}
        <input
          type="text"
          placeholder="Class Name"
          {...register("className", { required: "Class Name is required" })}
          className="input input-bordered w-full"
        />
        {errors.className && (
          <p className="text-red-500 text-sm">{errors.className.message}</p>
        )}

        {/* Trainer Name */}
        <input
          type="text"
          placeholder="Trainer Name"
          {...register("trainerName", { required: "Trainer name is required" })}
          className="input input-bordered w-full"
        />
        {errors.trainerName && (
          <p className="text-red-500 text-sm">{errors.trainerName.message}</p>
        )}

        {/* Schedule */}
        <input
          type="text"
          placeholder="Schedule (e.g 6-7 PM)"
          {...register("schedule", { required: "Schedule is required" })}
          className="input input-bordered w-full"
        />
        {errors.schedule && (
          <p className="text-red-500 text-sm">{errors.schedule.message}</p>
        )}

        {/* Select Days (React Select) */}
        <div>
          <label className="block mb-1 font-medium">Select Days</label>
          <Controller
            name="selectedDays"
            control={control}
            rules={{ required: "Please select at least one day" }}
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
          {errors.selectedDays && (
            <p className="text-red-500 text-sm">
              {errors.selectedDays.message}
            </p>
          )}
        </div>

        {/* Price */}
        <input
          type="number"
          placeholder="Price (USD)"
          {...register("price", { required: "Price is required" })}
          className="input input-bordered w-full"
        />
        {errors.price && (
          <p className="text-red-500 text-sm">{errors.price.message}</p>
        )}

        {/* Capacity */}
        <input
          type="number"
          placeholder="Max Capacity"
          {...register("capacity", { required: "Capacity is required" })}
          className="input input-bordered w-full"
        />
        {errors.capacity && (
          <p className="text-red-500 text-sm">{errors.capacity.message}</p>
        )}

        {/* Image */}
        <input
          type="text"
          placeholder="Cover Image URL"
          {...register("coverImage", { required: "Image URL is required" })}
          className="input input-bordered w-full"
        />
        {errors.coverImage && (
          <p className="text-red-500 text-sm">{errors.coverImage.message}</p>
        )}

        {/* Description */}
        <textarea
          placeholder="Description"
          {...register("description", { required: "Description is required" })}
          className="textarea textarea-bordered w-full"
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Submitting..." : "Add Class"}
        </button>
      </form>
    </Motion.div>
  );
};

export default AddClass;
