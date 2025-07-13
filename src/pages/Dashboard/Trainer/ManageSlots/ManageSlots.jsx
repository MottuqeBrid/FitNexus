import { useQuery } from "@tanstack/react-query";
import { FaTrash, FaEdit, FaTimes } from "react-icons/fa";
import Swal from "sweetalert2";
import Select from "react-select";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import useAuth from "../../../../hooks/useAuth";
import { useState, useEffect } from "react";

const ManageSlots = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const [slots, setSlots] = useState([]);
  const [editingSlot, setEditingSlot] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [classes, setClasses] = useState([]);
  const [trainerData, setTrainerData] = useState(null);
  const [editFormData, setEditFormData] = useState({
    slotName: "",
    slotTime: "",
    day: null,
    classId: null,
    className: "",
    price: "",
    capacity: "",
    otherInfo: "",
  });

  const { isLoading, isError, refetch } = useQuery({
    queryKey: ["trainerSlots", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/trainers/classes/${user.email}`);
      const trainer = res.data[0];
      setSlots(trainer?.slots || []);
      setTrainerData(trainer);
      return res.data;
    },
  });

  // Fetch classes for dropdown
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await axiosSecure.get("/classes");
        console.log("Classes response:", res.data);
        setClasses(res.data);
      } catch (error) {
        console.error("Failed to fetch classes:", error);
        // If classes endpoint fails, you might want to use a fallback or show an error
        Swal.fire({
          icon: "warning",
          title: "Classes not available",
          text: "Unable to load classes for selection",
        });
      }
    };
    fetchClasses();
  }, [axiosSecure]);

  // Open edit modal
  const handleEditSlot = (slot) => {
    setEditingSlot(slot);
    setEditFormData({
      slotName: slot.slotName || "",
      slotTime: slot.time || "",
      day: slot.day ? { value: slot.day, label: slot.day } : null,
      classId: slot.classId
        ? { value: slot.classId, label: slot.className }
        : null,
      className: slot.className || "",
      price: slot.price || "",
      capacity: slot.capacity || "",
      otherInfo: slot.otherInfo || "",
    });
    console.log("Classes available:", classes);
    console.log("Current slot class info:", {
      classId: slot.classId,
      className: slot.className,
    });
    setIsEditModalOpen(true);
  };

  // Close edit modal
  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingSlot(null);
    setEditFormData({
      slotName: "",
      slotTime: "",
      day: null,
      classId: null,
      className: "",
      price: "",
      capacity: "",
      otherInfo: "",
    });
  };

  // Handle edit form changes
  const handleEditFormChange = (e) => {
    setEditFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle select changes in edit form
  const handleEditSelectChange = (selected, field) => {
    setEditFormData((prev) => ({
      ...prev,
      [field]: selected,
    }));
  };

  // Submit edit form
  const handleEditSubmit = async (e) => {
    e.preventDefault();

    if (
      !editFormData.slotName ||
      !editFormData.slotTime ||
      !editFormData.day ||
      !editFormData.classId
    ) {
      return Swal.fire({
        icon: "warning",
        title: "Validation Error",
        text: "Please fill in all required fields.",
      });
    }

    const updatedSlot = {
      ...editingSlot,
      slotName: editFormData.slotName,
      day: editFormData.day.value,
      time: editFormData.slotTime,
      classId: editFormData.classId.value,
      className: editFormData.classId.label,
      price: Number(editFormData.price || 0),
      capacity: Number(editFormData.capacity || 1),
      otherInfo: editFormData.otherInfo,
      updatedAt: new Date().toISOString(),
    };

    try {
      // Update the slot in the local slots array
      const updatedSlots = slots.map((slot) =>
        slot.slotId === editingSlot.slotId ? updatedSlot : slot
      );

      // Update trainer with modified slots array
      const res = await axiosSecure.patch(
        `/trainers/update-slots/${trainerData._id}`,
        {
          slots: updatedSlots,
        }
      );

      if (res.status === 200 || res.data.success) {
        Swal.fire({
          icon: "success",
          title: "Slot Updated Successfully",
          text: "The slot has been updated.",
        });
        closeEditModal();
        refetch();
      }
    } catch (error) {
      console.error("Error updating slot:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Failed to update slot",
      });
    }
  };

  const handleDeleteSlot = async (slotId) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This slot will be permanently removed!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await axiosSecure.delete(`/trainers/slots/${slotId}`);
      if (res.data.success) {
        Swal.fire("Deleted!", "Slot has been deleted.", "success");
        refetch();
      } else {
        throw new Error("Deletion not acknowledged by server.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      Swal.fire("Error", "Failed to delete slot.", "error");
    }
  };
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-primary">Manage Slots</h1>

      {isLoading ? (
        <div className="text-center py-8">
          <span className="loading loading-spinner loading-lg"></span>
          <p className="mt-2">Loading slots...</p>
        </div>
      ) : isError ? (
        <div className="text-red-500 text-center py-8">
          <p className="text-lg">Failed to load slots.</p>
          <button onClick={refetch} className="btn btn-outline btn-sm mt-2">
            Try Again
          </button>
        </div>
      ) : slots?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No slots found.</p>
          <p className="text-sm text-gray-400 mt-2">
            Create your first slot to get started!
          </p>
        </div>
      ) : (
        <div>
          <div className="mb-4 flex justify-between items-center">
            <p className="text-lg font-medium">
              Total Slots:{" "}
              <span className="badge badge-primary">{slots.length}</span>
            </p>
            <button onClick={refetch} className="btn btn-outline btn-sm">
              Refresh
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {slots.map((slot) => (
              <div
                key={slot.slotId}
                className="bg-base-100 shadow-lg rounded-lg border p-6 space-y-3 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-lg font-semibold text-primary">
                  {slot.slotName || "Unnamed Slot"}
                </h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Day:</span>{" "}
                    {slot.day || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Time:</span>{" "}
                    {slot.time || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Class:</span>{" "}
                    {slot.className || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Capacity:</span>{" "}
                    {slot.capacity ?? "Not set"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Price:</span>{" "}
                    {slot.price !== undefined ? `$${slot.price}` : "Free"}
                  </p>
                  {slot.isBooked && (
                    <div className="badge badge-success">Booked</div>
                  )}
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    className="btn btn-sm btn-warning flex-1"
                    title="Edit slot"
                    onClick={() => handleEditSlot(slot)}
                  >
                    <FaEdit className="mr-1" />
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-error flex-1"
                    title="Delete slot"
                    onClick={() => handleDeleteSlot(slot.slotId)}
                  >
                    <FaTrash className="mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Slot Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-base-100 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-base-100 z-70 border-b p-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">Edit Slot</h2>
              <button
                onClick={closeEditModal}
                className="btn btn-sm btn-circle btn-ghost"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {/* Slot Name */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Slot Name <span className="text-error">*</span>
                  </span>
                </label>
                <input
                  type="text"
                  name="slotName"
                  placeholder="e.g., Morning Cardio Session"
                  className="input input-bordered w-full"
                  value={editFormData.slotName}
                  onChange={handleEditFormChange}
                  required
                />
              </div>

              {/* Day Selection */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Select Day <span className="text-error">*</span>
                  </span>
                </label>
                <Select
                  options={trainerData?.availableDays || []}
                  value={editFormData?.day}
                  onChange={(selected) =>
                    handleEditSelectChange(selected, "day")
                  }
                  placeholder="Select a day"
                  isSearchable
                  isClearable
                  className="react-select-container w-full"
                  classNamePrefix="select"
                />
              </div>

              {/* Slot Time */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Slot Time <span className="text-error">*</span>
                  </span>
                </label>
                <input
                  type="text"
                  name="slotTime"
                  placeholder="e.g., 06:00 AM - 07:00 AM"
                  className="input input-bordered w-full"
                  value={editFormData?.slotTime}
                  onChange={handleEditFormChange}
                  required
                />
              </div>

              {/* Class Selection */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Select Class <span className="text-error">*</span>
                  </span>
                </label>
                <Select
                  options={
                    // First try to use fetched classes
                    Array.isArray(classes) && classes.length > 0
                      ? classes.map((cls) => ({
                          label: cls.className || cls.name,
                          value: cls._id,
                        }))
                      : // Fallback to trainer skills as classes
                        trainerData?.skills?.map((skill) => ({
                          label: skill.label || skill.value,
                          value: skill.value,
                        })) || []
                  }
                  value={editFormData.classId}
                  onChange={(selected) =>
                    handleEditSelectChange(selected, "classId")
                  }
                  placeholder="Select class"
                  isSearchable
                  isClearable
                  className="react-select-container w-full"
                  classNamePrefix="select"
                />
                {(!classes || classes.length === 0) &&
                  (!trainerData?.skills || trainerData.skills.length === 0) && (
                    <div className="text-sm text-error mt-1">
                      No classes available. Please contact administrator.
                    </div>
                  )}
                {Array.isArray(classes) &&
                  classes.length === 0 &&
                  trainerData?.skills &&
                  trainerData.skills.length > 0 && (
                    <div className="text-sm text-warning mt-1">
                      Using trainer skills as class options (classes endpoint
                      not available)
                    </div>
                  )}
              </div>

              {/* Price and Capacity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Price (USD)</span>
                  </label>
                  <input
                    type="number"
                    name="price"
                    placeholder="0.00"
                    className="input input-bordered"
                    value={editFormData.price}
                    onChange={handleEditFormChange}
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Capacity</span>
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    placeholder="Max participants"
                    className="input input-bordered"
                    value={editFormData.capacity}
                    onChange={handleEditFormChange}
                    min="1"
                  />
                </div>
              </div>

              {/* Other Info */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Additional Information
                  </span>
                </label>
                <textarea
                  name="otherInfo"
                  placeholder="Any additional details about this slot..."
                  className="textarea textarea-bordered"
                  rows={3}
                  value={editFormData.otherInfo}
                  onChange={handleEditFormChange}
                />
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Update Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageSlots;
