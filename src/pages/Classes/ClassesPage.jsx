import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ClassesPage = () => {
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const limit = 6;

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to first page when searching
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["classes", page, debouncedSearch],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/classes?page=${page}&limit=${limit}&search=${debouncedSearch}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center p-6">
        <p className="text-red-500 text-lg">
          Something went wrong loading classes.
        </p>
        <button
          className="btn btn-primary mt-4"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  const { classes = [], totalPages = 1 } = data || {};

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-6">All Classes</h2>

      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search classes..."
            className="input input-bordered w-full max-w-md"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="text-sm text-gray-600">
          {data?.totalClasses ? `${data.totalClasses} classes found` : ""}
        </div>
      </div>

      {classes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">
            {debouncedSearch
              ? "No classes found matching your search."
              : "No classes available."}
          </p>
          {debouncedSearch && (
            <button className="btn btn-outline" onClick={() => setSearch("")}>
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <div
              key={cls._id}
              className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
            >
              <figure>
                <img
                  src={cls.coverImage || cls.image || "/placeholder-class.jpg"}
                  alt={cls.className || cls.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.src = "/placeholder-class.jpg";
                  }}
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{cls.className || cls.name}</h2>
                <p className="text-gray-600 line-clamp-2">{cls.description}</p>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Trainer:</span>
                    <span className="font-medium">
                      {cls.trainerName || "TBA"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Price:</span>
                    <span className="font-bold text-primary">
                      ${cls.price || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Capacity:</span>
                    <span className="font-medium">{cls.capacity || "N/A"}</span>
                  </div>
                </div>
                <div className="card-actions justify-end mt-4">
                  <Link
                    to={`/classes/${cls._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex  flex-col sm:flex-row justify-center items-center mt-8 gap-4">
          {/* Previous Button */}
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="btn btn-outline btn-sm"
          >
            Previous
          </button>

          {/* Page Numbers */}
          <div className="flex gap-2 flex-wrap justify-center">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              // Show first page, last page, current page, and pages around current page
              if (
                p === 1 ||
                p === totalPages ||
                (p >= page - 1 && p <= page + 1)
              ) {
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`btn btn-sm ${
                      page === p ? "btn-primary" : "btn-outline"
                    }`}
                  >
                    {p}
                  </button>
                );
              }
              // Show ellipsis
              if (p === page - 2 || p === page + 2) {
                return (
                  <span key={p} className="px-2 py-1 text-gray-500">
                    ...
                  </span>
                );
              }
              return null;
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
            className="btn btn-outline btn-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ClassesPage;
