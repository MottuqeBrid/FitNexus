import { useQuery } from "@tanstack/react-query";
import { useState, useMemo, useCallback } from "react";
import Swal from "sweetalert2";
import { FaTrash, FaSearch } from "react-icons/fa";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const NewsletterSubscribers = () => {
  const axiosSecure = useAxiosSecure();
  const [search, setSearch] = useState("");

  // Fetch subscribers
  const {
    data: subscribers = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["newsletterSubscribers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/newsletter");
      return res.data;
    },
  });

  // Delete handler
  const handleDelete = useCallback(
    async (id) => {
      const confirm = await Swal.fire({
        title: "Are you sure?",
        text: "This will permanently delete the subscriber.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
      });

      if (!confirm.isConfirmed) return;

      try {
        const res = await axiosSecure.delete(`/newsletter/${id}`);
        if (res.status === 200) {
          Swal.fire("Deleted!", "Subscriber removed.", "success");
          refetch();
        }
      } catch (err) {
        console.log(err);
        Swal.fire("Error", "Something went wrong.", "error");
      }
    },
    [axiosSecure, refetch]
  );

  const filteredSubscribers = useMemo(() => {
    return subscribers.filter((sub) =>
      sub.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, subscribers]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Newsletter Subscribers</h2>

      {/* Search */}
      <div className="relative max-w-md mb-6">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by email..."
          className="input input-bordered w-full pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="text-center py-10">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : isError ? (
        <div className="text-center py-10 text-error">
          Failed to load subscribers.
        </div>
      ) : filteredSubscribers.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          {search ? "No matching subscribers found." : "No subscribers yet."}
        </div>
      ) : (
        <div className="overflow-x-auto border rounded-lg">
          <table className="table w-full">
            <thead className="bg-gray-100">
              <tr>
                <th>#</th>
                <th>Email</th>
                <th>Subscribed At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubscribers.map((subscriber, index) => (
                <tr key={subscriber._id}>
                  <td>{index + 1}</td>
                  <td>{subscriber.email}</td>
                  <td>
                    {new Date(subscriber.subscribedAt).toLocaleDateString()}
                  </td>
                  <td>
                    <button
                      className="btn btn-xs btn-error text-white"
                      onClick={() => handleDelete(subscriber._id)}
                    >
                      <FaTrash className="mr-1" />
                      Delete
                    </button>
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

export default NewsletterSubscribers;
