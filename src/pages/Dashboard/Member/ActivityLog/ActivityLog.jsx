import React, { useState, useEffect } from "react";
import {
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaUser,
  FaCalendarAlt,
  FaCommentDots,
  FaDumbbell,
  FaGraduationCap,
  FaCertificate,
  FaTag,
} from "react-icons/fa";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../Loading/Loading";

const ActivityLog = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchActivityLog();
  }, [user?.email]);

  const fetchActivityLog = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);
      const response = await axiosSecure.get(
        `/trainers/apply/byEmail/${user.email}`
      );

      // Since response.data is a single object, not an array
      const application = response.data;

      // Transform the single object to match our ActivityLog format
      const transformedData = [
        {
          _id: application._id,
          title: "Trainer Application",
          description: `Application to become a trainer with specialization in ${application.specialization}`,
          type: "trainer_application",
          status: application.status,
          adminMessage: application.adminMessage || null,
          adminName: application.adminName || null,
          messageType: application.messageType || null,
          createdAt: application.appliedAt,
          updatedAt: application.updatedAt || application.appliedAt,
          details: {
            fullName: application.fullName,
            email: application.email,
            age: application.age,
            yearsOfExperience: application.yearsOfExperience,
            specialization: application.specialization,
            certifications: application.certifications,
            bio: application.bio,
            skills:
              application.skills?.map((skill) => skill.label).join(", ") ||
              "No skills specified",
            availableDays:
              application.availableDays?.map((day) => day.label).join(", ") ||
              "No days specified",
            availableTime: application.availableTime,
            availableSlots:
              application.availableSlots
                ?.map((slot) => slot.label)
                .join(", ") || "No slots specified",
            extraInfo: application.extraInfo || "No additional information",
          },
        },
      ];

      setActivities(transformedData);
    } catch (error) {
      console.error("Error fetching activity log:", error);
      setError("Failed to load activity log");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <FaCheckCircle className="text-success text-xl" />;
      case "pending":
        return <FaClock className="text-warning text-xl" />;
      case "rejected":
        return <FaTimesCircle className="text-error text-xl" />;
      default:
        return <FaClock className="text-base-content/60 text-xl" />;
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      approved: "badge badge-success",
      pending: "badge badge-warning",
      rejected: "badge badge-error",
    };
    return badges[status] || "badge badge-ghost";
  };

  const getActivityTypeColor = (type) => {
    const colors = {
      membership: "bg-primary/10 text-primary",
      trainer_application: "bg-secondary/10 text-secondary",
      class_booking: "bg-accent/10 text-accent",
      payment: "bg-success/10 text-success",
      profile_update: "bg-info/10 text-info",
    };
    return colors[type] || "bg-base-300 text-base-content";
  };

  const getStatusMessage = (status) => {
    switch (status) {
      case "approved":
        return "🎉 Congratulations! Your trainer application has been approved.";
      case "pending":
        return "⏳ Your application is being reviewed by our admin team.";
      case "rejected":
        return "❌ Your application was not approved. Please check the admin message for details.";
      default:
        return "Your application status is being processed.";
    }
  };

  const getMessageTypeIcon = (messageType) => {
    switch (messageType) {
      case "approved":
        return "✅";
      case "rejected":
        return "❌";
      case "pending":
        return "📝";
      case "general":
        return "💬";
      default:
        return "📬";
    }
  };

  const getMessageTypeColor = (messageType) => {
    const colors = {
      approved: "bg-success/10 text-success",
      rejected: "bg-error/10 text-error",
      pending: "bg-warning/10 text-warning",
      general: "bg-info/10 text-info",
    };
    return colors[messageType] || "bg-base-200 text-base-content";
  };

  const formatMessageType = (messageType) => {
    const types = {
      approved: "Approval Message",
      rejected: "Rejection Message",
      pending: "Request More Information",
      general: "General Message",
    };
    return types[messageType] || "Admin Message";
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Activity Log</h1>
        <p className="text-base-content/70">
          Track your applications, bookings, and account activities
        </p>
      </div>

      {error && (
        <div className="alert alert-error mb-6">
          <span>{error}</span>
        </div>
      )}

      {activities.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl text-base-content/20 mb-4">📋</div>
          <h3 className="text-xl font-semibold mb-2">No Activity Yet</h3>
          <p className="text-base-content/60">
            Your activity log will appear here once you start using the platform
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {activities.map((activity) => (
            <div
              key={activity._id}
              className="card bg-base-100 shadow-lg border border-base-300 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="card-body">
                <div className="flex items-start gap-4">
                  {/* Status Icon */}
                  <div className="flex-shrink-0 mt-1">
                    {getStatusIcon(activity.status)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-lg font-semibold truncate">
                        {activity.title}
                      </h3>
                      <span className={getStatusBadge(activity.status)}>
                        {activity.status.charAt(0).toUpperCase() +
                          activity.status.slice(1)}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getActivityTypeColor(
                          activity.type
                        )}`}
                      >
                        <FaDumbbell className="inline mr-1" />
                        {activity.type
                          .replace("_", " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                      </span>
                    </div>

                    {/* Status Message */}
                    <div
                      className={`p-3 rounded-lg mb-3 ${
                        activity.status === "approved"
                          ? "bg-success/10 border border-success/20"
                          : activity.status === "pending"
                          ? "bg-warning/10 border border-warning/20"
                          : "bg-error/10 border border-error/20"
                      }`}
                    >
                      <p className="text-sm font-medium">
                        {getStatusMessage(activity.status)}
                      </p>
                    </div>

                    <p className="text-base-content/70 mb-3">
                      {activity.description}
                    </p>

                    {/* Enhanced Admin Message */}
                    {activity.adminMessage && (
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-3">
                        <div className="flex items-center gap-2 mb-3">
                          <FaCommentDots className="text-primary" />
                          <span className="font-semibold text-sm text-primary">
                            Admin Communication
                          </span>
                          {activity.messageType && (
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getMessageTypeColor(
                                activity.messageType
                              )}`}
                            >
                              <span>
                                {getMessageTypeIcon(activity.messageType)}
                              </span>
                              {formatMessageType(activity.messageType)}
                            </span>
                          )}
                        </div>

                        <div className="bg-white/70 rounded-md p-3 mb-2">
                          <p className="text-sm text-gray-800 leading-relaxed">
                            {activity.adminMessage}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <FaUser className="w-3 h-3" />
                              <span>From: {activity.adminName || "Admin"}</span>
                            </div>
                            {activity.updatedAt &&
                              activity.updatedAt !== activity.createdAt && (
                                <div className="flex items-center gap-1">
                                  <FaCalendarAlt className="w-3 h-3" />
                                  <span>
                                    Sent:{" "}
                                    {new Date(
                                      activity.updatedAt
                                    ).toLocaleString()}
                                  </span>
                                </div>
                              )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-sm text-base-content/60 flex-wrap">
                      <div className="flex items-center gap-1">
                        <FaCalendarAlt />
                        <span>
                          Applied:{" "}
                          {new Date(activity.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {activity.updatedAt !== activity.createdAt && (
                        <div className="flex items-center gap-1">
                          <span>
                            Last Updated:{" "}
                            {new Date(activity.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Application Details */}
                    {activity.details && (
                      <div className="mt-3 p-3 bg-base-200/50 rounded-lg">
                        <details className="cursor-pointer">
                          <summary className="font-medium text-sm flex items-center gap-2">
                            <FaCertificate className="text-primary" />
                            View Application Details
                          </summary>
                          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            {Object.entries(activity.details).map(
                              ([key, value]) => (
                                <div key={key} className="flex flex-col">
                                  <span className="capitalize text-base-content/60 text-xs">
                                    {key.replace("_", " ")}:
                                  </span>
                                  <span className="font-medium text-base-content">
                                    {typeof value === "string" &&
                                    value.length > 50
                                      ? `${value.substring(0, 50)}...`
                                      : value || "Not provided"}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </details>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityLog;
