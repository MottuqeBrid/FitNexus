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
    queryKey: ["slots", user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/trainers/classes/${user.email}`);
      return res.data;
    },
  });

  const mutation = useMutation({
    mutationFn: (data) => {
      if (editingSlot) {
        console.log(editingSlot);
        return axiosSecure.put(`/trainers/classes/${editingSlot._id}`, {
          slot: data,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["slots", user.email]);
      Swal.fire(
        "Success",
        editingSlot ? "Slot updated" : "Slot added",
        "success"
      );
      reset();
      setIsModalOpen(false);
      setEditingSlot(null);
    },
    onError: () => {
      Swal.fire("Error", "Something went wrong", "error");
    },
  });

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This will delete the slot permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });
    if (!confirm.isConfirmed) return;
    await axiosSecure.delete(`/classes/delete/${id}`);
    queryClient.invalidateQueries(["slots", user.email]);
  };

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  const openEdit = (slot) => {
    setEditingSlot(slot);
    setValue("slotName", slot.slotName);
    setValue("slotTime", slot.slotTime);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">My Slots</h2>
      </div>

      {isLoading ? (
        <div className="loading loading-lg mx-auto" />
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Index</th>
                <th>Available Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((slot, index) => (
                <tr key={slot._id}>
                  <td>{index + 1}</td>
                  <td>{slot.availableTime}</td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-sm btn-accent"
                      onClick={() => openEdit(slot)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-error"
                      onClick={() => handleDelete(slot._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-base-100 p-6 rounded-lg w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">
              {editingSlot ? "Edit Slot" : "Add Slot"}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <input
                type="text"
                {...register("slotName", { required: true })}
                placeholder="Slot Name"
                className="input input-bordered w-full"
              />
              {errors.slotName && (
                <p className="text-red-500">Slot Name is required</p>
              )}

              <input
                type="text"
                {...register("slotTime", { required: true })}
                placeholder="Slot Time"
                className="input input-bordered w-full"
              />
              {errors.slotTime && (
                <p className="text-red-500">Slot Time is required</p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="btn btn-accent"
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingSlot(null);
                    reset();
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingSlot ? "Update" : "Add"}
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
