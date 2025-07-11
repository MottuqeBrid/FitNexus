import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useCallback } from "react";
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
              onClick={() => setSelectedTrainer(row.original)}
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Trainer Details</h3>
              <button
                className="btn btn-sm btn-circle btn-ghost"
                onClick={() => setSelectedTrainer(null)}
              >
                ✕
              </button>
            </div>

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
                  <span className="ml-2">{selectedTrainer?.age}</span>
                </p>
              </div>

              <div>
                <p className="mb-2">
                  <strong className="text-gray-700">Available Time:</strong>
                  <span className="ml-2">{selectedTrainer?.availableTime}</span>
                </p>
                <p className="mb-2">
                  <strong className="text-gray-700">Status:</strong>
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
              </div>
            </div>

            <div className="mb-4">
              <p className="mb-2">
                <strong className="text-gray-700">Skills:</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedTrainer?.skills?.map((skill, index) => (
                  <span key={index} className="badge badge-outline">
                    {skill}
                  </span>
                )) || <span className="text-gray-500">No skills listed</span>}
              </div>
            </div>

            <div className="mb-6">
              <p className="mb-2">
                <strong className="text-gray-700">Available Days:</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedTrainer?.availableDays?.map(
                  (day, index) =>
                    (
                      <span key={index} className="badge badge-accent">
                        {typeof day === "string" ? day : day.label || day.value}
                      </span>
                    ) || <span className="text-gray-500">No days listed</span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-end">
              {selectedTrainer?.status === "pending" && (
                <>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() =>
                      handleStatusUpdate(selectedTrainer?._id, "approved")
                    }
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() =>
                      handleStatusUpdate(selectedTrainer?._id, "rejected")
                    }
                  >
                    Reject
                  </button>
                </>
              )}
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => setSelectedTrainer(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppliedTrainers;
