import React, { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const AddSlot = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [trainerData, setTrainerData] = useState(null);
  const [classes, setClasses] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    slotName: "",
    slotTime: "",
    day: null,
    classId: null,
    className: "",
    price: "",
    capacity: "",
    otherInfo: "",
  });

  // Fetch trainer info
  useEffect(() => {
    const fetchTrainer = async () => {
      const res = await axiosSecure.get(
        `/trainers/apply/byEmail/${user.email}`
      );
      setTrainerData(res.data);
    };
    fetchTrainer();
  }, [user?.email, axiosSecure]);

  // Fetch class list
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await axiosSecure.get("/classes");
        setClasses(res.data);
      } catch (error) {
        console.error("Failed to fetch classes:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to load classes",
        });
      }
    };
    fetchClasses();
  }, [axiosSecure]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSelectChange = (selected, field) => {
    setFormData((prev) => ({ ...prev, [field]: selected }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (
      !formData.slotName ||
      !formData.slotTime ||
      !formData.day ||
      !formData.classId
    ) {
      setIsSubmitting(false);
      return Swal.fire({
        icon: "warning",
        title: "Validation Error",
        text: "Please fill in all required fields.",
      });
    }

    const newSlot = {
      slotName: formData.slotName,
      day: formData.day.value,
      time: formData.slotTime,
      classId: formData.classId.value,
      className: formData.classId.label,
      price: Number(formData.price || 0),
      capacity: Number(formData.capacity || 1),
      isBooked: false,
      bookedBy: [],
      createdAt: new Date().toISOString(),
      otherInfo: formData.otherInfo,
    };

    try {
      const res = await axiosSecure.patch(
        `/trainers/add-slots/${trainerData._id}`,
        { slots: [newSlot] } // Send as array as expected by API
      );

      if (res.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Slot Added Successfully",
          text: `Added 1 slot. Total slots: ${res.data.totalSlots}`,
        });
        setFormData({
          slotName: "",
          slotTime: "",
          day: null,
          classId: null,
          className: "",
          price: "",
          capacity: "",
          otherInfo: "",
        });
      } else {
        throw new Error("Failed to add slot");
      }
    } catch (err) {
      console.error("Error adding slot:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          err.response?.data?.message || err.message || "Failed to add slot",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!trainerData) {
    return (
      <div className="max-w-3xl mx-auto bg-base-100 shadow-xl p-6 rounded-lg">
        <div className="flex items-center justify-center">
          <span className="loading loading-spinner loading-lg"></span>
          <span className="ml-2">Loading trainer data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-base-100 shadow-xl p-6 rounded-lg">
      <h2 className="text-3xl font-bold mb-6 text-center text-primary">
        Add New Slot
      </h2>

      {/* Trainer Info Display */}
      <div className="bg-base-200 p-4 rounded-lg mb-6">
        <h3 className="text-lg font-semibold mb-3 text-secondary">
          Trainer Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Full Name</span>
            </label>
            <input
              readOnly
              className="input input-bordered bg-base-100 w-full"
              value={trainerData.fullName}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Email</span>
            </label>
            <input
              readOnly
              className="input input-bordered bg-base-100 w-full"
              value={trainerData.email}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Age</span>
            </label>
            <input
              readOnly
              className="input input-bordered bg-base-100 w-full"
              value={`${trainerData.age} years`}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Experience</span>
            </label>
            <input
              readOnly
              className="input input-bordered bg-base-100 w-full"
              value={`${trainerData.yearsOfExperience} years`}
            />
          </div>
        </div>
      </div>

      {/* Current Slots Display */}
      {trainerData.slots && trainerData.slots.length > 0 && (
        <div className="bg-base-200 p-4 rounded-lg mb-6">
          <h3 className="text-lg font-semibold mb-3 text-base">
            Current Slots ({trainerData.slots.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {trainerData.slots.slice(-6).map((slot, index) => (
              <div
                key={slot.slotId || index}
                className="bg-base-100 p-3 rounded border"
              >
                <div className="text-sm font-medium">{slot.slotName}</div>
                <div className="text-xs opacity-70">
                  {slot.day} • {slot.time}
                </div>
                <div className="text-xs opacity-70">{slot.className}</div>
              </div>
            ))}
          </div>
          {trainerData.slots.length > 6 && (
            <div className="text-center mt-2">
              <span className="text-sm opacity-70">
                ... and {trainerData.slots.length - 6} more slots
              </span>
            </div>
          )}
        </div>
      )}

      {/* Add Slot Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-base-200 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-4 text-base">Slot Details</h3>

          {/* Day selection */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">
                Select Day <span className="text-error">*</span>
              </span>
            </label>
            <Select
              options={trainerData.availableDays}
              value={formData.day}
              onChange={(selected) => handleSelectChange(selected, "day")}
              placeholder="Select a day"
              isSearchable
              isClearable
              className="react-select-container w-full"
              classNamePrefix="select"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">
                  Slot Name <span className="text-error">*</span>
                </span>
              </label>
              <input
                name="slotName"
                placeholder="e.g., Morning Cardio Session"
                className="input input-bordered w-full"
                value={formData.slotName}
                onChange={handleChange}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">
                  Slot Time <span className="text-error">*</span>
                </span>
              </label>
              <input
                name="slotTime"
                placeholder="e.g., 06:00 AM - 07:00 AM"
                className="input input-bordered w-full"
                value={formData.slotTime}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Class selection */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">
                Select Class <span className="text-error">*</span>
              </span>
            </label>
            <Select
              options={classes?.classes?.map((cls) => ({
                label: cls.className || cls.name,
                value: cls._id,
              }))}
              value={formData.classId}
              onChange={(selected) => handleSelectChange(selected, "classId")}
              placeholder="Select class"
              isSearchable
              isClearable
              className="react-select-container w-full"
              classNamePrefix="select"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Price (USD)</span>
              </label>
              <input
                name="price"
                type="number"
                placeholder="0.00"
                className="input input-bordered w-full"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Capacity</span>
              </label>
              <input
                name="capacity"
                type="number"
                placeholder="Max participants"
                className="input input-bordered w-full"
                value={formData.capacity}
                onChange={handleChange}
                min="1"
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">
                Additional Information
              </span>
            </label>
            <textarea
              name="otherInfo"
              placeholder="Any additional details about this slot..."
              className="textarea textarea-bordered w-full"
              rows={3}
              value={formData.otherInfo}
              onChange={handleChange}
            ></textarea>
          </div>
        </div>

        <div className="form-control mt-6">
          <button
            type="submit"
            className={`btn btn-primary btn-lg ${
              isSubmitting ? "loading" : ""
            }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding Slot..." : "Add Slot"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSlot;
