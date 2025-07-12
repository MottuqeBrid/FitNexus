import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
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

  const { data: appliedTrainers = [], refetch } = useQuery({
    queryKey: ["appliedTrainers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/trainers/applied");
      return res.data;
    },
  });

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
        refetch();
        Swal.fire("Deleted!", "Application deleted.", "success");
      }
    } catch (err) {
      Swal.fire("Error", "Something went wrong.", "error");
    }
  };

  const handleStatusUpdate = async (id, status) => {
    const confirm = await Swal.fire({
      title: `Confirm to ${status}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `Yes, ${status}`,
    });

    if (!confirm.isConfirmed) return;

    try {
      await axiosSecure.put(`/trainers/apply/${id}`, { status });
      refetch();
      Swal.fire("Success", `Trainer ${status}ed`, "success");
    } catch (err) {
      Swal.fire("Error", "Failed to update status", "error");
    }
  };

  const filteredData = appliedTrainers.filter((item) =>
    item.fullName.toLowerCase().includes(search.toLowerCase())
  );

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
    []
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

      <input
        type="text"
        placeholder="Search by name..."
        className="input input-bordered w-full max-w-xs mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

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
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between mt-4">
          <button
            className="btn btn-sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </button>
          <span>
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

      {/* Details Modal */}
      {selectedTrainer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full space-y-3">
            <h3 className="text-xl font-semibold">Trainer Details</h3>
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
              <strong>Skills:</strong> {selectedTrainer.skills?.join(", ")}
            </p>
            <p>
              <strong>Days:</strong> {selectedTrainer.availableDays?.join(", ")}
            </p>
            <p>
              <strong>Time:</strong> {selectedTrainer.availableTime}
            </p>
            <p>
              <strong>Status:</strong> {selectedTrainer.status}
            </p>

            <div className="flex gap-2 mt-4">
              <button
                className="btn btn-sm btn-success"
                onClick={() =>
                  handleStatusUpdate(selectedTrainer._id, "approved")
                }
              >
                Approve
              </button>
              <button
                className="btn btn-sm btn-warning"
                onClick={() =>
                  handleStatusUpdate(selectedTrainer._id, "rejected")
                }
              >
                Reject
              </button>
              <button
                className="btn btn-sm"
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
