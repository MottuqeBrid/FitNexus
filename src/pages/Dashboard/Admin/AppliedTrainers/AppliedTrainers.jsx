import { useEffect, useState } from "react";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import {
  FaEye,
  FaTrash,
  FaCheck,
  FaTimes,
  FaSearch,
  FaEnvelope,
} from "react-icons/fa";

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

  const handleSendMessage = async (id, email, currentStatus) => {
    const { value: formValues } = await Swal.fire({
      title: "Send Message to Applicant",
      html: `
        <div class="text-left space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Message Type:
            </label>
            <select id="message-type" class="w-full p-2 border border-gray-300 rounded-md">
              <option value="general">General Message</option>
              <option value="approved">Approval Message</option>
              <option value="rejected">Rejection Message</option>
              <option value="pending">Request More Information</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Message Content: <span class="text-red-500">*</span>
            </label>
            <textarea
              id="admin-message"
              class="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows="5"
              placeholder="Enter your message to the applicant..."
              required
            ></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Update Status (Optional):
            </label>
            <select id="status-update" class="w-full p-2 border border-gray-300 rounded-md">
              <option value="">Keep current status (${currentStatus})</option>
              <option value="approved">Approve</option>
              <option value="rejected">Reject</option>
              <option value="pending">Set to Pending</option>
            </select>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Send Message",
      confirmButtonColor: "#3B82F6",
      cancelButtonText: "Cancel",
      preConfirm: () => {
        const messageType = document.getElementById("message-type").value;
        const message = document.getElementById("admin-message").value.trim();
        const statusUpdate = document.getElementById("status-update").value;

        if (!message) {
          Swal.showValidationMessage("Message content is required");
          return false;
        }

        return {
          messageType,
          message,
          statusUpdate: statusUpdate || currentStatus,
        };
      },
    });

    if (!formValues) return; // User cancelled

    try {
      await axiosSecure.put(`/trainers/apply/${id}`, {
        status: formValues.statusUpdate,
        email,
        adminMessage: formValues.message,
        messageType: formValues.messageType,
        adminName: "Admin", // Replace with actual admin name
        updatedAt: new Date().toISOString(),
      });

      setAppliedTrainers((prev) =>
        prev.map((trainer) =>
          trainer._id === id
            ? {
                ...trainer,
                status: formValues.statusUpdate,
                adminMessage: formValues.message,
                messageType: formValues.messageType,
                adminName: "Admin",
                updatedAt: new Date().toISOString(),
              }
            : trainer
        )
      );

      Swal.fire({
        title: "Message Sent!",
        text: `Message sent successfully${
          formValues.statusUpdate !== currentStatus ? " and status updated" : ""
        }`,
        icon: "success",
        timer: 3000,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to send message", "error");
    }
  };

  const handleStatusUpdate = async (id, status, email) => {
    const { value: message } = await Swal.fire({
      title: `${status === "approved" ? "Approve" : "Reject"} Application`,
      html: `
        <div class="text-left">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Message to applicant ${
              status === "rejected" ? "(Required)" : "(Optional)"
            }:
          </label>
          <textarea
            id="admin-message"
            class="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            rows="4"
            placeholder="${
              status === "approved"
                ? "Congratulations! Your application has been approved. Welcome to our team!"
                : "Thank you for your application. Unfortunately, we are unable to approve it at this time. Please feel free to reapply in the future."
            }"
            ${status === "rejected" ? "required" : ""}
          ></textarea>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: `${status === "approved" ? "Approve" : "Reject"}`,
      confirmButtonColor: status === "approved" ? "#10B981" : "#EF4444",
      preConfirm: () => {
        const messageInput = document.getElementById("admin-message");
        const messageValue = messageInput.value.trim();

        if (status === "rejected" && !messageValue) {
          Swal.showValidationMessage("Message is required for rejection");
          return false;
        }

        return messageValue;
      },
    });

    if (message === undefined) return; // User cancelled

    try {
      await axiosSecure.put(`/trainers/apply/${id}`, {
        status,
        email,
        adminMessage: message || null,
        adminName: "Admin",
        updatedAt: new Date().toISOString(),
      });

      setAppliedTrainers((prev) =>
        prev.map((trainer) =>
          trainer._id === id
            ? {
                ...trainer,
                status,
                adminMessage: message || null,
                adminName: "Admin",
                updatedAt: new Date().toISOString(),
              }
            : trainer
        )
      );

      Swal.fire({
        title: "Success!",
        text: `Application ${status}ed successfully${
          message ? " with message sent to applicant" : ""
        }`,
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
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
                    <th>Admin Message</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((trainer) => (
                    <tr key={trainer._id}>
                      <td>
                        <div className="font-medium">{trainer.fullName}</div>
                        <div className="text-sm text-gray-500">
                          Applied:{" "}
                          {new Date(trainer.appliedAt).toLocaleDateString()}
                        </div>
                      </td>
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
                      <td>
                        {trainer.adminMessage ? (
                          <div className="max-w-xs">
                            <p
                              className="text-sm text-gray-600 truncate"
                              title={trainer.adminMessage}
                            >
                              {trainer.adminMessage.length > 50
                                ? `${trainer.adminMessage.substring(0, 50)}...`
                                : trainer.adminMessage}
                            </p>
                            <small className="text-xs text-gray-400">
                              By: {trainer.adminName || "Admin"}
                              {trainer.messageType && (
                                <span className="ml-1 text-blue-500">
                                  ({trainer.messageType})
                                </span>
                              )}
                            </small>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">
                            No message
                          </span>
                        )}
                      </td>
                      <td>
                        <div className="flex gap-1 flex-wrap">
                          <button
                            className="btn btn-xs btn-accent tooltip"
                            data-tip="View Details"
                            onClick={() => setSelectedTrainer(trainer)}
                          >
                            <FaEye />
                          </button>

                          <button
                            className="btn btn-xs btn-info tooltip"
                            data-tip="Send Message"
                            onClick={() =>
                              handleSendMessage(
                                trainer._id,
                                trainer.email,
                                trainer.status
                              )
                            }
                          >
                            <FaEnvelope />
                          </button>

                          {trainer.status === "pending" && (
                            <>
                              <button
                                className="btn btn-xs btn-success tooltip"
                                data-tip="Approve"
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
                                className="btn btn-xs btn-warning tooltip"
                                data-tip="Reject"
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
                            className="btn btn-xs btn-error tooltip"
                            data-tip="Delete"
                            onClick={() => handleDelete(trainer._id)}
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
      </div>

      {/* Enhanced Modal - keeping the existing modal code */}
      {selectedTrainer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Trainer Application Details</h3>
              <button
                className="btn btn-sm btn-circle"
                onClick={() => setSelectedTrainer(null)}
              >
                ✕
              </button>
            </div>

            {/* Add Send Message button in modal header */}
            <div className="mb-4">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSelectedTrainer(null);
                  handleSendMessage(
                    selectedTrainer._id,
                    selectedTrainer.email,
                    selectedTrainer.status
                  );
                }}
              >
                <FaEnvelope className="mr-2" />
                Send Message
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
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
                  <strong>Experience:</strong>{" "}
                  {selectedTrainer.yearsOfExperience} years
                </p>
                <p>
                  <strong>Specialization:</strong>{" "}
                  {selectedTrainer.specialization}
                </p>
                <p>
                  <strong>Status:</strong>
                  <span
                    className={`ml-2 badge ${
                      selectedTrainer.status === "approved"
                        ? "badge-success"
                        : selectedTrainer.status === "rejected"
                        ? "badge-error"
                        : "badge-warning"
                    }`}
                  >
                    {selectedTrainer.status}
                  </span>
                </p>
              </div>

              <div className="space-y-3">
                <p>
                  <strong>Available Time:</strong>{" "}
                  {selectedTrainer.availableTime}
                </p>
                {selectedTrainer.availableDays && (
                  <p>
                    <strong>Available Days:</strong>{" "}
                    {selectedTrainer.availableDays
                      .map((day) => day.value || day)
                      .join(", ")}
                  </p>
                )}
                {selectedTrainer.availableSlots && (
                  <p>
                    <strong>Available Slots:</strong>{" "}
                    {selectedTrainer.availableSlots
                      .map((slot) => slot.value || slot)
                      .join(", ")}
                  </p>
                )}
                {selectedTrainer.skills && (
                  <p>
                    <strong>Skills:</strong>{" "}
                    {selectedTrainer.skills
                      .map((skill) => skill.value || skill)
                      .join(", ")}
                  </p>
                )}
              </div>
            </div>

            {selectedTrainer.bio && (
              <div className="mt-4">
                <p>
                  <strong>Bio:</strong>
                </p>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-md">
                  {selectedTrainer.bio}
                </p>
              </div>
            )}

            {selectedTrainer.certifications && (
              <div className="mt-4">
                <p>
                  <strong>Certifications:</strong>
                </p>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-md">
                  {selectedTrainer.certifications}
                </p>
              </div>
            )}

            {selectedTrainer.adminMessage && (
              <div className="mt-4">
                <p>
                  <strong>Admin Message:</strong>
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-md">
                  <p className="text-gray-700">
                    {selectedTrainer.adminMessage}
                  </p>
                  <small className="text-gray-500">
                    By: {selectedTrainer.adminName || "Admin"}{" "}
                    {selectedTrainer.messageType && (
                      <span className="text-blue-600">
                        ({selectedTrainer.messageType})
                      </span>
                    )}
                    {selectedTrainer.updatedAt && (
                      <>
                        {" "}
                        •{" "}
                        {new Date(
                          selectedTrainer.updatedAt
                        ).toLocaleDateString()}
                      </>
                    )}
                  </small>
                </div>
              </div>
            )}

            {selectedTrainer.extraInfo && (
              <div className="mt-4">
                <p>
                  <strong>Additional Information:</strong>
                </p>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-md">
                  {selectedTrainer.extraInfo}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppliedTrainers;
