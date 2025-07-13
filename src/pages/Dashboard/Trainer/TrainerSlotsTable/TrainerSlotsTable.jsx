import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const TrainerSlotsTable = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [trainerData, setTrainerData] = useState(null);

  const { data: slots = [], isLoading } = useQuery({
    queryKey: ["trainerSlots", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/trainers/classes/${user.email}`);
      const trainer = res.data[0];
      setTrainerData(trainer);
      return trainer?.slots || [];
    },
  });

  const handleDelete = async (slotId) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This will delete the slot permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      // Remove slot from local array
      const updatedSlots = slots.filter((slot) => slot.slotId !== slotId);

      // Update trainer with filtered slots
      await axiosSecure.patch(`/trainers/update-slots/${trainerData._id}`, {
        slots: updatedSlots,
      });

      queryClient.invalidateQueries(["trainerSlots", user.email]);
      Swal.fire({
        icon: "success",
        title: "Deleted",
        text: "Slot deleted successfully",
      });
    } catch (error) {
      console.error("Error deleting slot:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to delete slot",
      });
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-primary">My Slots</h2>
        <div className="flex gap-2 items-center">
          <span className="badge badge-primary badge-lg">
            Total: {slots.length}
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <span className="loading loading-spinner loading-lg"></span>
          <span className="ml-2">Loading slots...</span>
        </div>
      ) : slots.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">No slots found</div>
          <div className="text-sm text-gray-400">
            Create your first slot to get started!
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto bg-base-100 rounded-lg shadow">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Index</th>
                <th>Slot Name</th>
                <th>Day</th>
                <th>Time</th>
                <th>Class</th>
                <th>Price</th>
                <th>Capacity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((slot, index) => (
                <tr key={slot.slotId}>
                  <td className="font-medium">{index + 1}</td>
                  <td>
                    <div className="font-semibold">{slot.slotName}</div>
                    {slot.otherInfo && (
                      <div className="text-xs text-gray-500 mt-1">
                        {slot.otherInfo}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className="badge badge-outline">{slot.day}</span>
                  </td>
                  <td>{slot.time}</td>
                  <td>{slot.className}</td>
                  <td>
                    <span className="font-medium">
                      {slot.price > 0 ? `$${slot.price}` : "Free"}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-neutral">
                      {slot.capacity || "N/A"}
                    </span>
                  </td>
                  <td>
                    {slot.isBooked ? (
                      <div className="flex flex-col">
                        <span className="badge badge-success">Booked</span>
                        {slot.bookedBy && slot.bookedBy.length > 0 && (
                          <span className="text-xs text-gray-500 mt-1">
                            {slot.bookedBy.length} booking(s)
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="badge badge-warning">Available</span>
                    )}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        className="btn btn-sm btn-error"
                        onClick={() => handleDelete(slot.slotId)}
                        title="Delete slot"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TrainerSlotsTable;
