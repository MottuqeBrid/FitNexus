import { useForm, Controller } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import Select from "react-select";
import { motion as Motion } from "framer-motion";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import { useState } from "react";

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
  singleValue: (provided) => ({
    ...provided,
    color: "#374151",
  }),
};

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
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [customTrainerMode, setCustomTrainerMode] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      className: "",
      description: "",
      coverImage: "",
      schedule: "",
      price: "",
      capacity: "",
      selectedDays: [],
      selectedTrainer: null,
      customTrainerName: "",
    },
  });

  const axiosSecure = useAxiosSecure();

  // Fetch approved trainers
  const { data: trainers = [], isLoading: trainersLoading } = useQuery({
    queryKey: ["appliedTrainers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/trainers/applied");
      return res.data.filter((trainer) => trainer.status === "approved");
    },
  });

  // Convert trainers to select options
  const trainerOptions = trainers.map((trainer) => ({
    value: trainer._id,
    label: `${trainer.fullName} (${trainer.email})`,
    trainer: trainer,
  }));

  const mutation = useMutation({
    mutationFn: (data) => axiosSecure.post("/classes", data),
    onSuccess: () => {
      Swal.fire("Success!", "Class added successfully", "success");
      reset();
      setSelectedTrainer(null);
      setCustomTrainerMode(false);
    },
    onError: () => {
      Swal.fire("Error", "Failed to add class", "error");
    },
  });

  const onSubmit = (data) => {
    const selectedTrainerData = data.selectedTrainer;

    const classData = {
      className: data.className,
      description: data.description,
      coverImage: data.coverImage,
      schedule: data.schedule,
      price: parseFloat(data.price),
      capacity: parseInt(data.capacity),
      selectedDays: data.selectedDays.map((day) => day.value),
      customTrainerName: data.customTrainerName || "",
      status: "active",
      createdAt: new Date(),
      createdBy: "admin",
      enrolled: 0,
      likes: 0,
      dislikes: 0,
    };

    // Add trainer information based on selection
    if (selectedTrainerData) {
      classData.selectedTrainer = selectedTrainerData.value;
      classData.trainerName = selectedTrainerData.trainer.fullName;
      classData.trainerEmail = selectedTrainerData.trainer.email;
    } else if (data.customTrainerName) {
      classData.trainerName = data.customTrainerName;
      classData.trainerEmail = "";
      classData.selectedTrainer = null;
    }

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

        {/* Trainer Assignment */}
        <div className="space-y-4">
          <label className="block mb-1 font-medium">Trainer Assignment</label>

          {/* Trainer Selection Mode */}
          <div className="space-y-3">
            {/* Select from approved trainers */}
            <div>
              <label className="label cursor-pointer justify-start gap-2">
                <input
                  type="radio"
                  name="trainerMode"
                  className="radio radio-primary"
                  checked={!customTrainerMode}
                  onChange={() => {
                    setCustomTrainerMode(false);
                    setSelectedTrainer(null);
                  }}
                />
                <span className="label-text">
                  Select from approved trainers
                </span>
              </label>

              {!customTrainerMode && (
                <div className="mt-2">
                  {trainersLoading ? (
                    <div className="flex items-center gap-2 p-3 border rounded-lg">
                      <span className="loading loading-spinner loading-sm"></span>
                      <span>Loading trainers...</span>
                    </div>
                  ) : (
                    <Controller
                      name="selectedTrainer"
                      control={control}
                      rules={{
                        required: !customTrainerMode
                          ? "Please select a trainer"
                          : false,
                      }}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={trainerOptions}
                          placeholder="Search and select a trainer..."
                          isClearable
                          isSearchable
                          styles={selectStyles}
                          onChange={(selectedOption) => {
                            field.onChange(selectedOption);
                            setSelectedTrainer(selectedOption);
                          }}
                          value={selectedTrainer}
                          className="react-select-container"
                          classNamePrefix="select"
                          formatOptionLabel={(option) => (
                            <div className="flex items-center gap-3">
                              <div className="avatar">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                  <span className="text-primary text-sm font-medium">
                                    {option.trainer.fullName
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </span>
                                </div>
                              </div>
                              <div>
                                <div className="font-medium">
                                  {option.trainer.fullName}
                                </div>
                                <div className="text-xs opacity-60">
                                  {option.trainer.email}
                                </div>
                              </div>
                            </div>
                          )}
                        />
                      )}
                    />
                  )}
                  {errors.selectedTrainer && !customTrainerMode && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.selectedTrainer.message}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Custom trainer name */}
            <div>
              <label className="label cursor-pointer justify-start gap-2">
                <input
                  type="radio"
                  name="trainerMode"
                  className="radio radio-primary"
                  checked={customTrainerMode}
                  onChange={() => {
                    setCustomTrainerMode(true);
                    setSelectedTrainer(null);
                  }}
                />
                <span className="label-text">Enter custom trainer name</span>
              </label>

              {customTrainerMode && (
                <div className="mt-2">
                  <input
                    type="text"
                    placeholder="Enter trainer name"
                    className={`input input-bordered w-full ${
                      errors.customTrainerName ? "input-error" : ""
                    }`}
                    {...register("customTrainerName", {
                      required: customTrainerMode
                        ? "Please enter trainer name"
                        : false,
                      minLength: customTrainerMode
                        ? {
                            value: 2,
                            message:
                              "Trainer name must be at least 2 characters",
                          }
                        : false,
                    })}
                  />
                  {errors.customTrainerName && customTrainerMode && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.customTrainerName.message}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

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
