import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useCallback, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const AppliedTrainers = () => {
  const axiosSecure = useAxiosSecure();
  const [search, setSearch] = useState("");
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  // Debug effect to monitor selectedTrainer changes
  useEffect(() => {
    if (selectedTrainer) {
      console.log("Modal should open with trainer:", selectedTrainer);
      // Add escape key handler
      const handleEscape = (e) => {
        if (e.key === "Escape") {
          setSelectedTrainer(null);
        }
      };
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";

      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "unset";
      };
    } else {
      console.log("Modal should close");
      // Ensure body scroll is restored
      document.body.style.overflow = "unset";
    }
  }, [selectedTrainer]);

  const {
    data: appliedTrainers = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["appliedTrainers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/trainers/applied");
      return res.data;
    },
  });

  const handleDelete = useCallback(
    async (id) => {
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
          refetch();
          Swal.fire("Deleted!", "Application deleted.", "success");
          setSelectedTrainer(null); // Close modal if open
        }
      } catch (error) {
        console.error("Delete error:", error);
        Swal.fire("Error", "Something went wrong.", "error");
      }
    },
    [axiosSecure, refetch]
  );

  const handleStatusUpdate = useCallback(
    async (id, status) => {
      const confirm = await Swal.fire({
        title: `Confirm to ${status}?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `Yes, ${status}`,
      });

      if (!confirm.isConfirmed) return;

      try {
        await axiosSecure.put(`/trainers/apply/${id}`, {
          status,
          email: selectedTrainer.email,
        });
        refetch();
        setSelectedTrainer(null); // Close modal after status update
        Swal.fire("Success", `Trainer ${status}ed`, "success");
      } catch (error) {
        console.error("Status update error:", error);
        Swal.fire("Error", "Failed to update status", "error");
      }
    },
    [axiosSecure, refetch, selectedTrainer]
  );

  const filteredData = useMemo(() => {
    if (!appliedTrainers) return [];
    return appliedTrainers.filter((item) =>
      item.fullName?.toLowerCase().includes(search.toLowerCase())
    );
  }, [appliedTrainers, search]);

  const columns = useMemo(
    () => [
      {
        header: "Name",
        accessorKey: "fullName",
      },
      {
        header: "Email",
        accessorKey: "email",
      },
      {
        header: "Status",
        accessorKey: "status",
        cell: ({ row }) => (
          <span
            className={`badge ${
              row.original.status === "approved"
                ? "badge-success"
                : row.original.status === "rejected"
                ? "badge-error"
                : "badge-warning"
            }`}
          >
            {row.original.status}
          </span>
        ),
      },
      {
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <button
              className="btn btn-xs btn-accent"
              onClick={() => {
                console.log("Details button clicked!");
                console.log("Trainer data:", row.original);
                setSelectedTrainer(row.original);
              }}
            >
              Details
            </button>
            <button
              className="btn btn-xs btn-error"
              onClick={() => handleDelete(row.original._id)}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    [handleDelete]
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Trainer Applications</h2>

      <div className="mb-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <input
          type="text"
          placeholder="Search by name..."
          className="input input-bordered w-full max-w-xs"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="text-sm text-gray-600">
          Total Applications: {appliedTrainers.length}
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="loading loading-spinner loading-lg"></div>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th key={header.id}>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-8">
                      {search
                        ? "No trainers found matching your search."
                        : "No trainer applications found."}
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <tr key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-4">
              <button
                className="btn btn-sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Previous
              </button>
              <span className="text-sm">
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount()}
              </span>
              <button
                className="btn btn-sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {/* Details Modal */}
      {selectedTrainer && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setSelectedTrainer(null)}
          ></div>

          {/* Modal Content */}
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <div
              className="bg-white rounded-lg shadow-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
                <h3 className="text-xl font-semibold">
                  Trainer Application Details
                </h3>
                <button
                  className="btn btn-sm btn-circle btn-ghost hover:btn-neutral"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrainer(null);
                  }}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Debug info - remove in production */}
              {import.meta.env.DEV && (
                <details className="mb-4 p-3 bg-gray-100 rounded text-xs">
                  <summary className="cursor-pointer font-semibold">
                    Debug Info (Dev Only)
                  </summary>
                  <pre className="mt-2 whitespace-pre-wrap">
                    {JSON.stringify(selectedTrainer, null, 2)}
                  </pre>
                </details>
              )}

              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="mb-2">
                    <strong className="text-gray-700">Name:</strong>
                    <span className="ml-2">{selectedTrainer?.fullName}</span>
                  </p>
                  <p className="mb-2">
                    <strong className="text-gray-700">Email:</strong>
                    <span className="ml-2">{selectedTrainer?.email}</span>
                  </p>
                  <p className="mb-2">
                    <strong className="text-gray-700">Age:</strong>
                    <span className="ml-2">
                      {selectedTrainer?.age || "Not specified"}
                    </span>
                  </p>
                  <p className="mb-2">
                    <strong className="text-gray-700">Profile Image:</strong>
                    {selectedTrainer?.photoURL ? (
                      <div className="mt-2">
                        <img
                          src={selectedTrainer.photoURL}
                          alt="Profile"
                          className="w-16 h-16 rounded-full object-cover"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      </div>
                    ) : (
                      <span className="ml-2 text-gray-500">
                        No image provided
                      </span>
                    )}
                  </p>
                </div>

                <div>
                  <p className="mb-2">
                    <strong className="text-gray-700">Available Time:</strong>
                    <span className="ml-2">
                      {selectedTrainer?.availableTime || "Not specified"}
                    </span>
                  </p>
                  <p className="mb-2">
                    <strong className="text-gray-700">
                      Application Status:
                    </strong>
                    <span
                      className={`ml-2 badge ${
                        selectedTrainer?.status === "approved"
                          ? "badge-success"
                          : selectedTrainer?.status === "rejected"
                          ? "badge-error"
                          : "badge-warning"
                      }`}
                    >
                      {selectedTrainer?.status}
                    </span>
                  </p>
                  <p className="mb-2">
                    <strong className="text-gray-700">Applied On:</strong>
                    <span className="ml-2">
                      {selectedTrainer?.appliedAt
                        ? new Date(
                            selectedTrainer.appliedAt
                          ).toLocaleDateString()
                        : "Not available"}
                    </span>
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <p className="mb-2">
                  <strong className="text-gray-700">Skills:</strong>
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedTrainer?.skills &&
                  Array.isArray(selectedTrainer.skills) &&
                  selectedTrainer.skills.length > 0 ? (
                    selectedTrainer.skills.map((skill, index) => (
                      <span key={index} className="badge badge-outline">
                        {typeof skill === "string"
                          ? skill
                          : skill.label || skill.value || skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">No skills listed</span>
                  )}
                </div>
              </div>

              {/* Available Days */}
              <div className="mb-4">
                <p className="mb-2">
                  <strong className="text-gray-700">Available Days:</strong>
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedTrainer?.availableDays &&
                  Array.isArray(selectedTrainer.availableDays) &&
                  selectedTrainer.availableDays.length > 0 ? (
                    selectedTrainer.availableDays.map((day, index) => (
                      <span key={index} className="badge badge-accent">
                        {typeof day === "string"
                          ? day
                          : day.label || day.value || day}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">No days listed</span>
                  )}
                </div>
              </div>

              {/* Experience and Bio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="mb-2">
                    <strong className="text-gray-700">
                      Years of Experience:
                    </strong>
                    <span className="ml-2">
                      {selectedTrainer?.yearsOfExperience ||
                        selectedTrainer?.experience ||
                        "Not specified"}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="mb-2">
                    <strong className="text-gray-700">Time Slot:</strong>
                    <span className="ml-2">
                      {selectedTrainer?.availableTimeSlot ||
                        selectedTrainer?.timeSlot ||
                        "Not specified"}
                    </span>
                  </p>
                </div>
              </div>

              {/* Bio/Description */}
              {selectedTrainer?.bio && (
                <div className="mb-4">
                  <p className="mb-2">
                    <strong className="text-gray-700">Bio:</strong>
                  </p>
                  <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded">
                    {selectedTrainer.bio}
                  </p>
                </div>
              )}

              {/* Certifications */}
              {selectedTrainer?.certifications &&
                Array.isArray(selectedTrainer.certifications) &&
                selectedTrainer.certifications.length > 0 && (
                  <div className="mb-4">
                    <p className="mb-2">
                      <strong className="text-gray-700">Certifications:</strong>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedTrainer.certifications.map((cert, index) => (
                        <span
                          key={index}
                          className="badge badge-success badge-outline"
                        >
                          {typeof cert === "string"
                            ? cert
                            : cert.label || cert.value || cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {/* Handle certifications as a string */}
              {selectedTrainer?.certifications &&
                !Array.isArray(selectedTrainer.certifications) && (
                  <div className="mb-4">
                    <p className="mb-2">
                      <strong className="text-gray-700">Certifications:</strong>
                    </p>
                    <span className="badge badge-success badge-outline">
                      {selectedTrainer.certifications}
                    </span>
                  </div>
                )}

              {/* Social Links */}
              {(selectedTrainer?.socialLinks || selectedTrainer?.socials) && (
                <div className="mb-6">
                  <p className="mb-2">
                    <strong className="text-gray-700">Social Media:</strong>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {/* Check both socialLinks and socials for backward compatibility */}
                    {(selectedTrainer?.socialLinks?.facebook ||
                      selectedTrainer?.socials?.facebook) && (
                      <a
                        href={
                          selectedTrainer?.socialLinks?.facebook ||
                          selectedTrainer?.socials?.facebook
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                      >
                        📘 Facebook
                      </a>
                    )}
                    {(selectedTrainer?.socialLinks?.instagram ||
                      selectedTrainer?.socials?.instagram) && (
                      <a
                        href={
                          selectedTrainer?.socialLinks?.instagram ||
                          selectedTrainer?.socials?.instagram
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="text-pink-600 hover:text-pink-800 flex items-center gap-1"
                      >
                        📷 Instagram
                      </a>
                    )}
                    {(selectedTrainer?.socialLinks?.twitter ||
                      selectedTrainer?.socials?.twitter) && (
                      <a
                        href={
                          selectedTrainer?.socialLinks?.twitter ||
                          selectedTrainer?.socials?.twitter
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-400 hover:text-blue-600 flex items-center gap-1"
                      >
                        🐦 Twitter
                      </a>
                    )}
                    {selectedTrainer?.socialLinks?.linkedin && (
                      <a
                        href={selectedTrainer.socialLinks.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 hover:text-blue-900 flex items-center gap-1"
                      >
                        💼 LinkedIn
                      </a>
                    )}
                    {selectedTrainer?.socialLinks?.website && (
                      <a
                        href={selectedTrainer.socialLinks.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-600 hover:text-gray-800 flex items-center gap-1"
                      >
                        🌐 Website
                      </a>
                    )}

                    {/* Show a message if no social links are available */}
                    {!selectedTrainer?.socialLinks?.facebook &&
                      !selectedTrainer?.socialLinks?.instagram &&
                      !selectedTrainer?.socialLinks?.twitter &&
                      !selectedTrainer?.socialLinks?.linkedin &&
                      !selectedTrainer?.socialLinks?.website &&
                      !selectedTrainer?.socials?.facebook &&
                      !selectedTrainer?.socials?.instagram &&
                      !selectedTrainer?.socials?.twitter && (
                        <span className="text-gray-500">
                          No social media links provided
                        </span>
                      )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 justify-end mt-6 pt-4 border-t border-gray-200">
                {selectedTrainer?.status === "pending" && (
                  <>
                    <button
                      type="button"
                      className="btn btn-sm btn-success hover:scale-105 transition-transform"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log("Approve button clicked");
                        handleStatusUpdate(selectedTrainer?._id, "approved");
                      }}
                    >
                      ✓ Approve
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-warning hover:scale-105 transition-transform"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log("Reject button clicked");
                        handleStatusUpdate(selectedTrainer?._id, "rejected");
                      }}
                    >
                      ✗ Reject
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="btn btn-sm btn-ghost hover:btn-neutral transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log("Close button clicked");
                    setSelectedTrainer(null);
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppliedTrainers;
