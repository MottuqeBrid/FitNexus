import { useEffect, useState } from "react";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { FaEye, FaTrash, FaCheck, FaTimes, FaSearch } from "react-icons/fa";

const AppliedTrainers = () => {
  const axiosSecure = useAxiosSecure();
  const [search, setSearch] = useState("");
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [appliedTrainers, setAppliedTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const res = await axiosSecure.get("/trainers/applied");
        setAppliedTrainers(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchTrainers();
  }, [axiosSecure]);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirm.isConfirmed) return;

    try {
      const result = await axiosSecure.delete(`/trainers/apply/${id}`);
      if (result.status === 200) {
        setAppliedTrainers((prev) => prev.filter((t) => t._id !== id));
        Swal.fire("Deleted!", "Application deleted.", "success");
      }
    } catch (err) {
      console.log(err);
      Swal.fire("Error", "Something went wrong.", "error");
    }
  };

  const handleStatusUpdate = async (id, status, email) => {
    const confirm = await Swal.fire({
      title: `Confirm to ${status}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `Yes, ${status}`,
    });

    if (!confirm.isConfirmed) return;

    try {
      await axiosSecure.put(`/trainers/apply/${id}`, { status, email });
      setAppliedTrainers((prev) =>
        prev.map((trainer) =>
          trainer._id === id ? { ...trainer, status } : trainer
        )
      );
      Swal.fire("Success", `Trainer ${status}ed`, "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to update status", "error");
    }
  };

  const filteredData = appliedTrainers.filter((item) =>
    item.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Trainer Applications
          </h2>

          <div className="relative max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name..."
              className="input input-bordered w-full pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : filteredData.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">
                {search
                  ? "No applications found matching your search"
                  : "No trainer applications yet"}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((trainer) => (
                    <tr key={trainer._id}>
                      <td>{trainer.fullName}</td>
                      <td>{trainer.email}</td>
                      <td>
                        <span
                          className={`badge ${
                            trainer.status === "approved"
                              ? "badge-success"
                              : trainer.status === "rejected"
                              ? "badge-error"
                              : "badge-warning"
                          }`}
                        >
                          {trainer.status}
                        </span>
                      </td>
                      <td className="flex gap-2">
                        <button
                          className="btn btn-xs btn-accent"
                          onClick={() => setSelectedTrainer(trainer)}
                        >
                          <FaEye />
                        </button>
                        {trainer.status === "pending" && (
                          <>
                            <button
                              className="btn btn-xs btn-success"
                              onClick={() =>
                                handleStatusUpdate(
                                  trainer._id,
                                  "approved",
                                  trainer.email
                                )
                              }
                            >
                              <FaCheck />
                            </button>
                            <button
                              className="btn btn-xs btn-warning"
                              onClick={() =>
                                handleStatusUpdate(
                                  trainer._id,
                                  "rejected",
                                  trainer.email
                                )
                              }
                            >
                              <FaTimes />
                            </button>
                          </>
                        )}
                        <button
                          className="btn btn-xs btn-error"
                          onClick={() => handleDelete(trainer._id)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Simple Modal */}
      {selectedTrainer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-lg max-w-lg w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Trainer Details</h3>
              <button
                className="btn btn-sm btn-circle"
                onClick={() => setSelectedTrainer(null)}
              >
                ✕
              </button>
            </div>
            <div className="space-y-2">
              <p>
                <strong>Name:</strong> {selectedTrainer.fullName}
              </p>
              <p>
                <strong>Email:</strong> {selectedTrainer.email}
              </p>
              <p>
                <strong>Age:</strong> {selectedTrainer.age}
              </p>
              <p>
                <strong>Status:</strong> {selectedTrainer.status}
              </p>
              <p>
                <strong>Available Time:</strong> {selectedTrainer.availableTime}
              </p>
              {selectedTrainer.availableDays && (
                <p>
                  <strong>Available Days:</strong>{" "}
                  {selectedTrainer.availableDays
                    .map((day) => day.value)
                    .join(", ")}
                </p>
              )}
              {selectedTrainer.skills && (
                <p>
                  <strong>Skills:</strong>
                  {selectedTrainer.skills
                    .map((skill) => skill.value || skill)
                    .join(", ")}
                </p>
              )}
              {selectedTrainer.extraInfo && (
                <p>
                  <strong>Extra Info:</strong> {selectedTrainer.extraInfo}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppliedTrainers;
