import React, { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import useAuth from "./../../../../hooks/useAuth";
import useAxiosSecure from "./../../../../hooks/useAxiosSecure";

const AddSlotForm = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [trainerData, setTrainerData] = useState(null);
  // const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    slotName: "",
    slotTime: "",
    day: null,
    classId: null,
    price: "",
    capacity: "",
    otherInfo: "",
  });

  useEffect(() => {
    const fetchTrainerData = async () => {
      try {
        const res = await axiosSecure.get(
          `/trainers/apply/byEmail/${user?.email}`
        );
        setTrainerData(res.data);
      } catch (err) {
        console.log(err);
        Swal.fire("Error", "Failed to load trainer data", "error");
      }
    };

    // const fetchClasses = async () => {
    //   try {
    //     const res = await axiosSecure.get(`/classes/by-trainer/${user?.email}`);
    //     setClasses(res.data || []);
    //   } catch (err) {
    //     Swal.fire("Error", "Failed to load classes", "error");
    //   }
    // };

    Promise.all([fetchTrainerData()]).finally(() => setLoading(false));
  }, [axiosSecure, user]);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSelectChange = (selected, field) =>
    setFormData((prev) => ({ ...prev, [field]: selected }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { slotName, slotTime, day, price, capacity, otherInfo } = formData;

    if (!slotName || !slotTime || !day) {
      return Swal.fire(
        "Validation Error",
        "All required fields must be filled",
        "warning"
      );
    }

    const newSlot = {
      slotName,
      day: day.value,
      time: slotTime,
      // classId: classId?.value,
      // className: classId?.label,
      price: Number(price || 0),
      capacity: Number(capacity || 1),
      otherInfo,
      isBooked: false,
      bookedBy: [],
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await axiosSecure.patch(
        `/trainers/add-slots/${trainerData._id}`,
        {
          slots: [newSlot],
        }
      );
      if (res.data?.success || res.status === 200) {
        Swal.fire("Success", "Slot added successfully", "success");
        setFormData({
          slotName: "",
          slotTime: "",
          day: null,
          // classId: null,
          price: "",
          capacity: "",
          otherInfo: "",
        });
      }
    } catch (err) {
      Swal.fire(
        "Error",
        err.response?.data?.message || "Failed to add slot",
        "error"
      );
    }
  };

  const dayOptions = trainerData?.availableDays || [];
  // const classOptions = classes.map((cls) => ({
  //   value: cls._id,
  //   label: cls.className || cls.name || "Unnamed",
  // }));

  if (loading) {
    return (
      <div className="flex justify-center items-center py-16">
        <span className="loading loading-dots loading-lg text-primary"></span>
      </div>
    );
  }

  if (!trainerData) {
    return <p className="text-center text-error">Trainer profile not found.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto bg-base-200 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center text-primary">
        Add New Slot
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Trainer Info (Read-only) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-base-100 p-4 rounded">
          <input
            readOnly
            className="input input-bordered"
            value={trainerData.fullName}
          />
          <input
            readOnly
            className="input input-bordered"
            value={trainerData.email}
          />
          <input
            readOnly
            className="input input-bordered"
            value={`Age: ${trainerData.age}`}
          />
          <input
            readOnly
            className="input input-bordered"
            value={`Experience: ${trainerData.yearsOfExperience} years`}
          />
        </div>

        {/* Select Day */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">
              Select Day <span className="text-error">*</span>
            </span>
          </label>
          <Select
            options={dayOptions}
            value={formData.day}
            onChange={(selected) => handleSelectChange(selected, "day")}
            placeholder="Choose a day"
          />
        </div>

        {/* Slot Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="slotName"
            placeholder="Slot Name *"
            value={formData.slotName}
            onChange={handleChange}
            className="input input-bordered"
          />
          <input
            name="slotTime"
            placeholder="Slot Time (e.g., 10 AM - 11 AM) *"
            value={formData.slotTime}
            onChange={handleChange}
            className="input input-bordered"
          />
        </div>

        {/* Price and Capacity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="price"
            type="number"
            min="0"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="input input-bordered"
          />
          <input
            name="capacity"
            type="number"
            min="1"
            placeholder="Capacity"
            value={formData.capacity}
            onChange={handleChange}
            className="input input-bordered"
          />
        </div>

        {/* Additional Info */}
        <textarea
          name="otherInfo"
          rows={3}
          className="textarea textarea-bordered w-full"
          placeholder="Other information (optional)"
          value={formData.otherInfo}
          onChange={handleChange}
        ></textarea>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary w-full">
          Add Slot
        </button>
      </form>
    </div>
  );
};

export default AddSlotForm;
