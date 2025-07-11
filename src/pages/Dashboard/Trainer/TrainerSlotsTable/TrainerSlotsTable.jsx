import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const TrainerSlotsTable = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const { data: slots = [], isLoading } = useQuery({
    queryKey: ["trainer-slots", user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      const res = await axiosSecure.get(`/trainers/classes/${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      // Only update existing slot
      return axiosSecure.put(`/trainers/classes/${editingSlot._id}`, {
        slot: data,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["trainer-slots", user?.email]);
      Swal.fire("Success", "Slot updated successfully", "success");
      reset();
      setIsModalOpen(false);
      setEditingSlot(null);
    },
    onError: (error) => {
      console.error("Mutation error:", error);
      Swal.fire("Error", "Something went wrong. Please try again.", "error");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return axiosSecure.delete(`/trainers/classes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["trainer-slots", user?.email]);
      Swal.fire("Deleted!", "Slot deleted successfully.", "success");
    },
    onError: (error) => {
      console.error("Delete error:", error);
      Swal.fire("Error", "Failed to delete slot. Please try again.", "error");
    },
  });

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This will delete the slot permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      deleteMutation.mutate(id);
    }
  };

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  const openEdit = (slot) => {
    setEditingSlot(slot);
    setValue("slotName", slot.slotName || slot.className || "");
    setValue("slotTime", slot.slotTime || slot.availableTime || "");
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Training Slots</h2>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="loading loading-spinner loading-lg"></div>
        </div>
      ) : slots.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No slots available</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Index</th>
                <th>Slots</th>
                <th>Available Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((slot, index) => (
                <tr key={slot._id}>
                  <td>{index + 1}</td>
                  <td>{slot.slots?.length || "N/A"}</td>
                  <td>{slot?.availableTime || "N/A"}</td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        className="btn btn-sm btn-accent"
                        onClick={() => openEdit(slot)}
                        disabled={mutation.isPending}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-error"
                        onClick={() => handleDelete(slot._id)}
                        disabled={deleteMutation.isPending}
                      >
                        {deleteMutation.isPending ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-base-100 p-6 rounded-lg w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Edit Slot</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">Slot Name</span>
                </label>
                <input
                  type="text"
                  {...register("slotName", {
                    required: "Slot name is required",
                    minLength: {
                      value: 3,
                      message: "Slot name must be at least 3 characters",
                    },
                  })}
                  placeholder="Enter slot name"
                  className="input input-bordered w-full"
                />
                {errors.slotName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.slotName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="label">
                  <span className="label-text">Available Time</span>
                </label>
                <input
                  type="text"
                  {...register("slotTime", {
                    required: "Time slot is required",
                    // pattern: {
                    //   value:
                    //     /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]\s*(AM|PM|am|pm)?$/,
                    //   message:
                    //     "Please enter a valid time format (e.g., 10:00 AM)",
                    // },
                  })}
                  placeholder="e.g., 10:00 AM - 11:00 AM"
                  className="input input-bordered w-full"
                />
                {errors.slotTime && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.slotTime.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingSlot(null);
                    reset();
                  }}
                  disabled={mutation.isPending}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Updating...
                    </>
                  ) : (
                    "Update Slot"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainerSlotsTable;
