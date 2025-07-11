import { useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import axios from "axios";
import useAuth from "./../../../../hooks/useAuth";

const BeATrainer = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.displayName || "",
    email: user?.email || "",
    age: "",
    photoURL: user?.photoURL || "",
    skills: [],
    availableDays: [],
    availableTime: "",
    extraInfo: "",
  });

  const handleCheckboxChange = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSelectChange = (selectedOptions) => {
    const days = selectedOptions.map((option) => option.value);
    setFormData((prev) => ({ ...prev, availableDays: days }));
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trainerData = {
      ...formData,
      status: "pending",
      appliedAt: new Date(),
    };

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/trainers/apply`,
        trainerData
      );
      if (res.data.insertedId) {
        Swal.fire(
          "Success!",
          "Your application has been submitted!",
          "success"
        );
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  const daysOptions = [
    { value: "Sun", label: "Sun" },
    { value: "Mon", label: "Mon" },
    { value: "Tue", label: "Tue" },
    { value: "Wed", label: "Wed" },
    { value: "Thu", label: "Thu" },
    { value: "Fri", label: "Fri" },
    { value: "Sat", label: "Sat" },
  ];

  const skillOptions = ["Yoga", "Cardio", "Strength", "HIIT", "Zumba"];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-base-200 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Become a Trainer</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className="input input-bordered w-full"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          readOnly
          className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
        />

        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          className="input input-bordered w-full"
          placeholder="Age"
          required
        />

        <input
          type="text"
          name="photoURL"
          value={formData.photoURL}
          onChange={handleChange}
          className="input input-bordered w-full"
          placeholder="Profile Image URL"
        />

        <div>
          <label className="font-semibold block mb-1">Skills</label>
          <div className="grid grid-cols-2 gap-2">
            {skillOptions.map((skill) => (
              <label key={skill} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.skills.includes(skill)}
                  onChange={() => handleCheckboxChange(skill)}
                />
                {skill}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="font-semibold block mb-1">Available Days</label>
          <Select
            isMulti
            name="availableDays"
            options={daysOptions}
            onChange={handleSelectChange}
            className="basic-multi-select"
            classNamePrefix="select"
            required
          />
        </div>

        <input
          type="text"
          name="availableTime"
          value={formData.availableTime}
          onChange={handleChange}
          className="input input-bordered w-full"
          placeholder="Available time (e.g., 10 AM - 12 PM)"
          required
        />

        <textarea
          name="extraInfo"
          value={formData.extraInfo}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
          placeholder="Other info..."
        />

        <button type="submit" className="btn btn-primary w-full">
          Apply as Trainer
        </button>
      </form>
    </div>
  );
};

export default BeATrainer;
