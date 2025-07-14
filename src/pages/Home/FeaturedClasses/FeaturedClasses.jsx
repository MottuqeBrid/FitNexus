import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  FaUsers,
  FaDollarSign,
  FaCalendarAlt,
  FaStar,
  FaTrophy,
  FaFire,
  FaDumbbell,
  FaArrowRight,
  FaEye,
  FaThumbsUp,
  FaThumbsDown,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const FeaturedClasses = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchFeaturedClasses = async () => {
      try {
        setLoading(true);
        // Backend should return top 6 classes sorted by enrolled (totalBooked) in descending order
        const res = await axiosSecure.get("/classes/home/featured-classes");
        console.log("Featured classes data:", res.data);
        setClasses(res.data.classes || res.data || []);
      } catch (err) {
        console.error("Error loading featured classes:", err);
        setError("Failed to load featured classes");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedClasses();
  }, [axiosSecure]);

  const getRankBadge = (index) => {
    const badges = {
      0: {
        color: "bg-gradient-to-r from-yellow-400 to-yellow-600",
        icon: FaTrophy,
        text: "#1",
        shadow: "shadow-yellow-200",
      },
      1: {
        color: "bg-gradient-to-r from-gray-400 to-gray-600",
        icon: FaTrophy,
        text: "#2",
        shadow: "shadow-gray-200",
      },
      2: {
        color: "bg-gradient-to-r from-orange-400 to-orange-600",
        icon: FaTrophy,
        text: "#3",
        shadow: "shadow-orange-200",
      },
    };

    const badge = badges[index];
    if (!badge) return null;

    const IconComponent = badge.icon;

    return (
      <div
        className={`absolute top-3 left-3 ${badge.color} text-white px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold shadow-lg ${badge.shadow} z-10 animate-pulse`}
      >
        <IconComponent className="text-xs" />
        <span>{badge.text}</span>
      </div>
    );
  };

  const getPopularityLevel = (enrolled) => {
    if (enrolled >= 50)
      return { level: "🔥 Hot", color: "text-red-500", bg: "bg-red-50" };
    if (enrolled >= 20)
      return {
        level: "⭐ Popular",
        color: "text-orange-500",
        bg: "bg-orange-50",
      };
    if (enrolled >= 10)
      return { level: "📈 Trending", color: "text-blue-500", bg: "bg-blue-50" };
    return { level: "✨ New", color: "text-green-500", bg: "bg-green-50" };
  };

  const getStatusBadge = (status) => {
    return status === "active" ? (
      <div className="flex items-center gap-1 text-green-600 text-xs">
        <FaCheckCircle />
        <span>Active</span>
      </div>
    ) : (
      <div className="flex items-center gap-1 text-gray-500 text-xs">
        <span>Inactive</span>
      </div>
    );
  };

  const formatDays = (selectedDays) => {
    if (!selectedDays || selectedDays.length === 0) return "Schedule TBA";
    if (selectedDays.length <= 2) return selectedDays.join(", ");
    return `${selectedDays.slice(0, 2).join(", ")} +${selectedDays.length - 2}`;
  };

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-br from-base-100 to-base-200 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center items-center py-12">
            <div className="flex items-center gap-3">
              <div className="loading loading-spinner loading-lg text-primary"></div>
              <span className="text-lg">Loading featured classes...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-gradient-to-br from-base-100 to-base-200 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <div className="text-red-500 text-lg mb-4">{error}</div>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-outline btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-base-100 to-base-200 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaFire className="text-3xl text-orange-500 animate-bounce" />
            <h2 className="text-4xl font-bold">
              Featured <span className="text-primary">Classes</span>
            </h2>
            <FaFire className="text-3xl text-orange-500 animate-bounce" />
          </div>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Discover our most popular fitness classes! These top-rated sessions
            are loved by our community and have the highest enrollment rates.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <FaTrophy className="text-yellow-500" />
            <span className="text-sm font-medium text-base-content/60">
              Ranked by total enrollments • Updated daily
            </span>
          </div>
        </div>

        {/* Classes Grid */}
        {classes.length === 0 ? (
          <div className="text-center py-12">
            <FaDumbbell className="text-6xl text-base-content/20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              No Featured Classes Yet
            </h3>
            <p className="text-base-content/60">
              Check back soon for our most popular fitness classes!
            </p>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {classes.map((cls, index) => {
              const popularity = getPopularityLevel(cls.enrolled || 0);

              return (
                <div
                  key={cls._id || index}
                  className="bg-base-100 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden relative group border border-base-300"
                >
                  {/* Rank Badge */}
                  {getRankBadge(index)}

                  {/* Class Image */}
                  <div className="relative overflow-hidden">
                    {cls.coverImage || cls.image ? (
                      <img
                        src={cls.coverImage || cls.image}
                        alt={cls.className || cls.title || cls.name}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                        onError={(e) => {
                          e.target.src = "/placeholder-class.jpg";
                        }}
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <FaDumbbell className="text-4xl text-primary/50" />
                      </div>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300" />

                    {/* Popularity Badge */}
                    <div
                      className={`absolute top-3 right-3 ${popularity.bg} ${popularity.color} px-2 py-1 rounded-full text-xs font-semibold shadow-lg`}
                    >
                      {popularity.level}
                    </div>

                    {/* Status Badge */}
                    <div className="absolute bottom-3 left-3">
                      {getStatusBadge(cls.status)}
                    </div>
                  </div>

                  {/* Class Content */}
                  <div className="p-6">
                    {/* Class Title */}
                    <h3 className="text-xl font-bold mb-3 text-base-content line-clamp-1">
                      {cls.className ||
                        cls.title ||
                        cls.name ||
                        "Untitled Class"}
                    </h3>

                    {/* Class Description */}
                    <p className="text-base-content/70 text-sm mb-4 line-clamp-2">
                      {cls.description ||
                        "Join this amazing fitness class and transform your workout experience!"}
                    </p>

                    {/* Class Stats */}
                    <div className="space-y-3 mb-4">
                      {/* Total Enrollments - Main Feature */}
                      <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg border border-primary/20">
                        <div className="flex items-center gap-2">
                          <FaUsers className="text-primary" />
                          <span className="font-medium">Enrolled</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-2xl font-bold text-primary">
                            {cls.enrolled || 0}
                          </span>
                          <span className="text-sm text-base-content/60">
                            students
                          </span>
                        </div>
                      </div>

                      {/* Additional Stats */}
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <FaDollarSign className="text-success" />
                          <span>${cls.price || 0}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <FaUsers className="text-secondary" />
                          <span>Max {cls.capacity || "N/A"}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <FaClock className="text-info" />
                          <span className="text-xs">
                            {cls.schedule || "TBA"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <FaCalendarAlt className="text-warning" />
                          <span className="text-xs">
                            {formatDays(cls.selectedDays)}
                          </span>
                        </div>
                      </div>

                      {/* Like/Dislike Stats */}
                      <div className="flex items-center justify-between p-2 bg-base-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1 text-green-600">
                            <FaThumbsUp className="text-xs" />
                            <span className="text-sm font-medium">
                              {cls.likes || 0}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-red-600">
                            <FaThumbsDown className="text-xs" />
                            <span className="text-sm font-medium">
                              {cls.dislikes || 0}
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-base-content/60">
                          {(cls.likes || 0) + (cls.dislikes || 0) > 0
                            ? `${Math.round(
                                ((cls.likes || 0) /
                                  ((cls.likes || 0) + (cls.dislikes || 0))) *
                                  100
                              )}% positive`
                            : "No ratings yet"}
                        </div>
                      </div>
                    </div>

                    {/* Trainer Info */}
                    {cls.trainerName && (
                      <div className="mb-4 p-3 bg-base-200 rounded-lg border border-base-300">
                        <div className="text-xs text-base-content/60 mb-1">
                          Instructor:
                        </div>
                        <div className="font-medium text-sm flex items-center justify-between">
                          <span>{cls.trainerName}</span>
                          {cls.trainerEmail && (
                            <span className="text-xs text-base-content/50">
                              Certified
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {cls.selectedTrainer ? (
                        <Link
                          to={`/trainers/${cls.selectedTrainer}`}
                          className="btn btn-primary btn-sm flex-1 flex items-center gap-2"
                        >
                          <FaEye />
                          View Trainer
                        </Link>
                      ) : (
                        <button
                          className="btn btn-outline btn-sm flex-1"
                          disabled
                        >
                          No Trainer Assigned
                        </button>
                      )}

                      <Link
                        to="/classes"
                        className="btn btn-outline btn-sm flex items-center gap-1"
                      >
                        <FaArrowRight />
                        All Classes
                      </Link>
                    </div>

                    {/* Enrollment Progress */}
                    {cls.capacity && cls.enrolled && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-base-content/60 mb-1">
                          <span>Enrollment Progress</span>
                          <span>
                            {Math.round((cls.enrolled / cls.capacity) * 100)}%
                          </span>
                        </div>
                        <div className="w-full bg-base-300 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.min(
                                (cls.enrolled / cls.capacity) * 100,
                                100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Class Popularity Indicator */}
                    {cls.enrolled > 0 && (
                      <div className="mt-3 text-center">
                        <div className="text-xs text-base-content/50">
                          {cls.enrolled >= 20
                            ? "🚀 Highly"
                            : cls.enrolled >= 10
                            ? "📈 Moderately"
                            : "✨ Recently"}{" "}
                          Popular Class
                        </div>
                      </div>
                    )}

                    {/* Created By Info */}
                    <div className="mt-3 pt-3 border-t border-base-300">
                      <div className="text-xs text-base-content/50 flex items-center justify-between">
                        <span>Created by: {cls.createdBy || "Unknown"}</span>
                        <span>
                          {new Date(cls.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Link
            to="/classes"
            className="btn btn-primary btn-lg flex items-center gap-2 mx-auto"
          >
            <FaDumbbell />
            Explore All Classes
            <FaArrowRight />
          </Link>
          <p className="text-sm text-base-content/60 mt-3">
            Discover hundreds of fitness classes and find your perfect workout
          </p>
        </div>

        {/* Enhanced Stats Summary */}
        {classes.length > 0 && (
          <div className="mt-12 bg-base-100 rounded-lg p-6 border border-base-300 shadow-lg">
            <h3 className="text-lg font-semibold text-center mb-6">
              Featured Classes Statistics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">
                  {classes.reduce((sum, cls) => sum + (cls.enrolled || 0), 0)}
                </div>
                <div className="text-sm text-base-content/60">
                  Total Enrolled
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">
                  {classes.length}
                </div>
                <div className="text-sm text-base-content/60">
                  Featured Classes
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">
                  {classes.length > 0
                    ? Math.round(
                        classes.reduce(
                          (sum, cls) => sum + (cls.enrolled || 0),
                          0
                        ) / classes.length
                      )
                    : 0}
                </div>
                <div className="text-sm text-base-content/60">
                  Avg. Enrollment
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-success">
                  {classes.reduce((sum, cls) => sum + (cls.likes || 0), 0)}
                </div>
                <div className="text-sm text-base-content/60">Total Likes</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedClasses;
