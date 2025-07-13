import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  FaThumbsUp,
  FaThumbsDown,
  FaEye,
  FaUsers,
  FaDollarSign,
  FaSearch,
  FaDumbbell,
  FaHeart,
} from "react-icons/fa";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const ClassesPage = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 6;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["classes", page, search],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/classes?page=${page}&limit=${limit}&search=${search}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  // Fetch user interactions for all classes
  const { data: userInteractions = {} } = useQuery({
    queryKey: ["userClassInteractions", user?.email],
    queryFn: async () => {
      if (!user?.email) return {};
      const res = await axiosSecure.get(
        `/classes/interactions?email=${user.email}`
      );
      return res.data; // Expected format: { classId: { type: 'like' | 'dislike' } }
    },
    enabled: !!user?.email,
  });

  // Like/Dislike mutation
  const interactionMutation = useMutation({
    mutationFn: async ({ classId, type }) => {
      const res = await axiosSecure.post(`/classes/${classId}/interaction`, {
        type, // 'like' or 'dislike'
        userEmail: user.email,
        userName: user.displayName,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["classes"]);
      queryClient.invalidateQueries(["userClassInteractions"]);
    },
    onError: (error) => {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: error.response?.data?.message || "Failed to update interaction",
      });
    },
  });

  const handleLike = (classId) => {
    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to like this class",
        showCancelButton: true,
        confirmButtonText: "Login",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
      return;
    }
    interactionMutation.mutate({ classId, type: "like" });
  };

  const handleDislike = (classId) => {
    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to dislike this class",
        showCancelButton: true,
        confirmButtonText: "Login",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
      return;
    }
    interactionMutation.mutate({ classId, type: "dislike" });
  };

  if (isLoading) return <div className="loading loading-lg mx-auto" />;
  if (isError)
    return <p className="text-red-500 text-center">Something went wrong.</p>;

  const { classes = [], totalPages = 1 } = data || {};

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <FaDumbbell className="text-primary" />
          All Fitness Classes
          <FaDumbbell className="text-primary" />
        </h2>
        <p className="text-gray-600 text-lg">
          Discover amazing fitness classes and join our community
        </p>
      </div>

      {/* Search Section */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-auto">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search classes..."
              className="input input-bordered w-full max-w-md pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="text-sm text-gray-600 bg-base-200 px-4 py-2 rounded-lg">
          {data?.totalClasses ? `${data.totalClasses} classes found` : ""}
        </div>
      </div>

      {classes.length === 0 ? (
        <div className="text-center py-12">
          <FaDumbbell className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg mb-4">
            {search
              ? "No classes found matching your search."
              : "No classes available."}
          </p>
          {search && (
            <button className="btn btn-outline" onClick={() => setSearch("")}>
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => {
            const userInteraction = userInteractions[cls._id];
            const userLiked = userInteraction?.type === "like";
            const userDisliked = userInteraction?.type === "dislike";

            return (
              <div
                key={cls._id}
                className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <figure className="relative">
                  <img
                    src={
                      cls.coverImage || cls.image || "/placeholder-class.jpg"
                    }
                    alt={cls.className || cls.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src = "/placeholder-class.jpg";
                    }}
                  />
                  <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <FaDollarSign />${cls.price || 0}
                  </div>
                  {cls.status && (
                    <div
                      className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-semibold ${
                        cls.status === "active"
                          ? "bg-success text-white"
                          : "bg-warning text-black"
                      }`}
                    >
                      {cls.status.toUpperCase()}
                    </div>
                  )}
                </figure>

                <div className="card-body">
                  <h2 className="card-title text-lg font-bold">
                    {cls.className || cls.name}
                  </h2>
                  <p className="text-gray-600 line-clamp-2">
                    {cls.description}
                  </p>

                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Trainer:</span>
                      <span className="font-medium">
                        {cls.trainerName || cls.customTrainerName || "TBA"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Schedule:</span>
                      <span className="font-medium">
                        {cls.schedule || "Not scheduled"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Days:</span>
                      <div className="flex gap-1 flex-wrap">
                        {cls.selectedDays && cls.selectedDays.length > 0 ? (
                          cls.selectedDays.map((day, index) => (
                            <span
                              key={index}
                              className="badge badge-outline badge-xs"
                            >
                              {day}
                            </span>
                          ))
                        ) : (
                          <span className="font-medium">Not specified</span>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Capacity:</span>
                      <span className="font-medium flex items-center gap-1">
                        <FaUsers />
                        {cls.capacity || "N/A"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Enrolled:</span>
                      <span className="font-medium flex items-center gap-1">
                        <FaHeart />
                        {cls.enrolled || 0}
                      </span>
                    </div>
                  </div>

                  {/* Like/Dislike Section */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleLike(cls._id)}
                        disabled={interactionMutation?.isPending}
                        className={`btn btn-sm ${
                          userLiked ? "btn-success" : "btn-outline btn-success"
                        } flex items-center gap-1`}
                        title="Like this class"
                      >
                        <FaThumbsUp />
                        <span>{cls.likes || 0}</span>
                      </button>

                      <button
                        onClick={() => handleDislike(cls?._id)}
                        disabled={interactionMutation?.isPending}
                        className={`btn btn-sm ${
                          userDisliked ? "btn-error" : "btn-outline btn-error"
                        } flex items-center gap-1`}
                        title="Dislike this class"
                      >
                        <FaThumbsDown />
                        <span>{cls?.dislikes || 0}</span>
                      </button>
                    </div>

                    {cls.selectedTrainer ? (
                      <Link
                        to={`/trainers/${cls.selectedTrainer}`}
                        className="btn btn-primary btn-sm flex items-center gap-1"
                      >
                        <FaEye />
                        View Trainer
                      </Link>
                    ) : (
                      <div className="btn btn-disabled btn-sm flex items-center gap-1">
                        <FaEye />
                        No Trainer Assigned
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row justify-center items-center mt-12 gap-4">
          {/* Previous Button */}
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="btn btn-outline btn-sm flex items-center gap-2"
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
            className="btn btn-outline btn-sm flex items-center gap-2"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ClassesPage;
