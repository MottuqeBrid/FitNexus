import React, { useState, useEffect } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaUser,
  FaEnvelope,
  FaStar,
  FaMapMarkerAlt,
  FaFilter,
  FaSearch,
  FaDollarSign,
  FaCreditCard,
  FaCheckCircle,
  FaInfoCircle,
  FaPhone,
  FaGraduationCap,
  FaDumbbell,
  FaTimes,
  FaUsers,
  FaStarHalfAlt,
  FaRegStar,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaGlobe,
} from "react-icons/fa";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../Loading/Loading";
import Swal from "sweetalert2";

const BookedTrainer = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [bookingData, setBookingData] = useState({
    payments: [],
    trainers: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: 0,
    comment: "",
    bookingId: "",
    trainerId: "",
    trainerName: "",
  });

  useEffect(() => {
    fetchBookedTrainers();
  }, [user?.email]);

  const fetchBookedTrainers = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);
      const response = await axiosSecure.get(`/trainers/byUser/${user.email}`);
      setBookingData(response.data);
    } catch (error) {
      console.error("Error fetching booked trainers:", error);
      setError("Failed to load booked trainers");
    } finally {
      setLoading(false);
    }
  };

  // Filter payments that have trainer information
  const trainerBookings = bookingData.payments
    .map((payment, index) => ({
      ...payment,
      trainer: bookingData.trainers[index],
    }))
    .filter((booking) => booking.trainer && booking.trainerName);

  const getStatusBadge = (status) => {
    const badges = {
      completed: "badge badge-success",
      pending: "badge badge-warning",
      cancelled: "badge badge-error",
    };
    return badges[status] || "badge badge-info";
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return "✅";
      case "pending":
        return "⏳";
      case "cancelled":
        return "❌";
      default:
        return "📅";
    }
  };

  const openReviewModal = (booking) => {
    setReviewData({
      rating: 0,
      comment: "",
      bookingId: booking._id,
      trainerId: booking.trainerId,
      trainerName: booking.trainerName,
    });
    setShowReviewModal(true);
  };

  const handleStarClick = (rating) => {
    setReviewData((prev) => ({ ...prev, rating }));
  };

  const submitReview = async () => {
    if (reviewData.rating === 0) {
      Swal.fire("Error", "Please select a rating", "error");
      return;
    }
    if (!reviewData.comment.trim()) {
      Swal.fire("Error", "Please write a review comment", "error");
      return;
    }

    try {
      const reviewPayload = {
        ...reviewData,
        userEmail: user.email,
        userName: user.displayName,
        userPhoto: user.photoURL,
        createdAt: new Date().toISOString(),
      };
      console.log("Review Payload:", reviewPayload);

      await axiosSecure.post("/reviews/add", reviewPayload);

      Swal.fire({
        title: "Success!",
        text: "Your review has been submitted successfully",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      setShowReviewModal(false);
      setReviewData({
        rating: 0,
        comment: "",
        bookingId: "",
        trainerId: "",
        trainerName: "",
      });
    } catch (error) {
      console.error("Error submitting review:", error);
      Swal.fire("Error", "Failed to submit review", "error");
    }
  };

  const renderStars = (rating, interactive = false) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <button
          key={i}
          onClick={interactive ? () => handleStarClick(i) : undefined}
          className={`${
            interactive ? "cursor-pointer hover:scale-110" : "cursor-default"
          } transition-transform`}
          disabled={!interactive}
        >
          <FaStar
            className={`text-xl ${
              i <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          />
        </button>
      );
    }
    return stars;
  };

  const filteredBookings = trainerBookings.filter((booking) => {
    const matchesSearch =
      booking.trainerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.trainer?.specialization
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      booking.slotName?.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    switch (filter) {
      case "completed":
        return booking.status === "completed";
      case "pending":
        return booking.status !== "completed";
      default:
        return true;
    }
  });

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Booked Trainers</h1>
        <p className="text-base-content/70">
          View trainer details, classes, and leave reviews for your sessions
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="alert alert-error mb-6">
          <span>{error}</span>
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-base-100 rounded-lg p-4 mb-6 border border-base-300">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/40" />
            <input
              type="text"
              placeholder="Search by trainer name, specialization, or slot..."
              className="input input-bordered w-full pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {
              {
                all: "All Bookings",
                completed: "Completed",
                pending: "Active",
              }[filter]
            }
          </div>
        </div>
      </div>

      {/* Bookings Grid */}
      {filteredBookings.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl text-base-content/20 mb-4">🏋️‍♂️</div>
          <h3 className="text-xl font-semibold mb-2">
            {searchTerm || filter !== "all"
              ? "No bookings found"
              : "No trainers booked yet"}
          </h3>
          <p className="text-base-content/60">
            {searchTerm || filter !== "all"
              ? "Try adjusting your search or filter criteria"
              : "Start by booking a trainer to see your sessions here"}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBookings.map((booking) => (
            <div
              key={booking._id}
              className="card bg-base-100 shadow-lg border border-base-300 hover:shadow-xl transition-all duration-300"
            >
              <div className="card-body p-6">
                {/* Trainer Info Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="avatar">
                    <div className="w-16 h-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                      <img
                        src={
                          booking.trainer?.photoURL ||
                          "https://via.placeholder.com/64"
                        }
                        alt={booking.trainerName}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{booking.trainerName}</h3>
                    <p className="text-sm text-primary font-medium">
                      {booking.trainer?.specialization}
                    </p>
                    <p className="text-xs text-base-content/60">
                      {booking.trainer?.yearsOfExperience} years experience
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={getStatusBadge(booking.status)}>
                        {getStatusIcon(booking.status)} {booking.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Comprehensive Trainer Details */}
                <div className="space-y-3 mb-4">
                  {/* Slot Info */}
                  <div className="bg-primary/5 rounded-lg p-3">
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      <FaClock className="text-primary" /> Slot Information
                    </h4>
                    <div className="space-y-1 text-sm">
                      <p>
                        <strong>Slot:</strong> {booking.slotName}
                      </p>
                      <p>
                        <strong>Package:</strong> {booking.package}
                      </p>
                      <p>
                        <strong>Price:</strong>{" "}
                        <span className="text-success font-bold">
                          ${booking.price}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Trainer Skills & Classes */}
                  {booking.trainer?.skills && (
                    <div className="bg-secondary/5 rounded-lg p-3">
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <FaDumbbell className="text-secondary" /> Skills &
                        Expertise
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {booking.trainer.skills
                          .slice(0, 6)
                          .map((skill, index) => (
                            <span
                              key={index}
                              className="badge badge-secondary badge-sm"
                            >
                              {skill.label}
                            </span>
                          ))}
                        {booking.trainer.skills.length > 6 && (
                          <span className="badge badge-outline badge-sm">
                            +{booking.trainer.skills.length - 6} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Available Times */}
                  {booking.trainer?.availableTime && (
                    <div className="bg-accent/5 rounded-lg p-3">
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <FaCalendarAlt className="text-accent" /> Availability
                      </h4>
                      <div className="text-sm space-y-1">
                        <p>
                          <strong>Time:</strong> {booking.trainer.availableTime}
                        </p>
                        {booking.trainer.availableDays && (
                          <p>
                            <strong>Days:</strong>{" "}
                            {booking.trainer.availableDays
                              .map((d) => d.label)
                              .join(", ")}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Contact Information */}
                  <div className="bg-info/5 rounded-lg p-3">
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      <FaUser className="text-info" /> Contact Details
                    </h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <FaEnvelope className="text-base-content/60" />
                        <a
                          href={`mailto:${booking.trainer?.email}`}
                          className="link link-hover"
                        >
                          {booking.trainer?.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaPhone className="text-base-content/60" />
                        <span>{booking.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio & Certifications */}
                {(booking.trainer?.bio || booking.trainer?.certifications) && (
                  <div className="border-t border-base-300 pt-4 mb-4">
                    {booking.trainer?.bio && (
                      <div className="mb-3">
                        <h4 className="font-semibold text-sm mb-1">
                          About Trainer:
                        </h4>
                        <p className="text-sm text-base-content/80 bg-base-200 p-2 rounded">
                          {booking.trainer.bio.length > 100
                            ? `${booking.trainer.bio.substring(0, 100)}...`
                            : booking.trainer.bio}
                        </p>
                      </div>
                    )}
                    {booking.trainer?.certifications && (
                      <div>
                        <h4 className="font-semibold text-sm mb-1 flex items-center gap-1">
                          <FaGraduationCap className="text-primary" />{" "}
                          Certifications:
                        </h4>
                        <p className="text-sm text-base-content/80">
                          {booking.trainer.certifications}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Social Links */}
                {booking.trainer?.socialLinks &&
                  Object.values(booking.trainer.socialLinks).some(
                    (link) => link
                  ) && (
                    <div className="border-t border-base-300 pt-4 mb-4">
                      <h4 className="font-semibold text-sm mb-2">
                        Connect with Trainer:
                      </h4>
                      <div className="flex gap-2">
                        {booking.trainer.socialLinks.facebook && (
                          <a
                            href={booking.trainer.socialLinks.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-circle btn-outline"
                          >
                            <FaFacebook />
                          </a>
                        )}
                        {booking.trainer.socialLinks.instagram && (
                          <a
                            href={booking.trainer.socialLinks.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-circle btn-outline"
                          >
                            <FaInstagram />
                          </a>
                        )}
                        {booking.trainer.socialLinks.linkedin && (
                          <a
                            href={booking.trainer.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-circle btn-outline"
                          >
                            <FaLinkedin />
                          </a>
                        )}
                        {booking.trainer.socialLinks.website && (
                          <a
                            href={booking.trainer.socialLinks.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-circle btn-outline"
                          >
                            <FaGlobe />
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                {/* Payment Info */}
                <div className="border-t border-base-300 pt-4 mb-4">
                  <h4 className="font-semibold text-sm text-base-content/70 mb-2">
                    Payment Details:
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <FaCreditCard className="text-base-content/60" />
                      <span>Transaction:</span>
                      <span className="font-mono text-xs">
                        {booking.transactionId?.slice(-8)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-base-content/60" />
                      <span>Paid on:</span>
                      <span>
                        {new Date(booking.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="border-t border-base-300 pt-4 flex gap-2">
                  <button
                    className="btn btn-sm btn-outline flex-1"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    View Full Details
                  </button>
                  {booking.status === "completed" && (
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => openReviewModal(booking)}
                    >
                      <FaStar /> Review
                    </button>
                  )}
                </div>

                {/* Booking Metadata */}
                <div className="text-xs text-base-content/50 mt-2 border-t border-base-300 pt-2">
                  Booked on: {new Date(booking.bookedAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-base-100 rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">
                Review {reviewData.trainerName}
              </h3>
              <button
                className="btn btn-sm btn-circle btn-ghost"
                onClick={() => setShowReviewModal(false)}
              >
                <FaTimes />
              </button>
            </div>

            {/* Star Rating */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Rating:</label>
              <div className="flex gap-1">
                {renderStars(reviewData.rating, true)}
              </div>
            </div>

            {/* Review Text */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Your Review:
              </label>
              <textarea
                className="textarea textarea-bordered w-full h-24"
                placeholder="Share your experience with this trainer..."
                value={reviewData.comment}
                onChange={(e) =>
                  setReviewData((prev) => ({
                    ...prev,
                    comment: e.target.value,
                  }))
                }
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-2">
              <button
                className="btn btn-outline flex-1"
                onClick={() => setShowReviewModal(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary flex-1" onClick={submitReview}>
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detailed View Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-base-100 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Trainer Details</h3>
              <button
                className="btn btn-sm btn-circle btn-ghost"
                onClick={() => setSelectedBooking(null)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Left Column - Trainer Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-20 h-20 rounded-full">
                      <img
                        src={selectedBooking.trainer?.photoURL}
                        alt={selectedBooking.trainerName}
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">
                      {selectedBooking.trainerName}
                    </h4>
                    <p className="text-primary">
                      {selectedBooking.trainer?.specialization}
                    </p>
                    <p className="text-sm text-base-content/60">
                      {selectedBooking.trainer?.yearsOfExperience} years
                      experience
                    </p>
                  </div>
                </div>

                {selectedBooking.trainer?.bio && (
                  <div>
                    <h5 className="font-semibold mb-2">About:</h5>
                    <p className="text-sm text-base-content/80">
                      {selectedBooking.trainer.bio}
                    </p>
                  </div>
                )}

                {selectedBooking.trainer?.skills && (
                  <div>
                    <h5 className="font-semibold mb-2">Skills:</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedBooking.trainer.skills.map((skill, index) => (
                        <span key={index} className="badge badge-primary">
                          {skill.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Booking Details */}
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold mb-2">Booking Information:</h5>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Slot:</strong> {selectedBooking.slotName}
                    </p>
                    <p>
                      <strong>Package:</strong> {selectedBooking.package}
                    </p>
                    <p>
                      <strong>Price:</strong> ${selectedBooking.price}
                    </p>
                    <p>
                      <strong>Status:</strong>
                      <span
                        className={`ml-2 ${getStatusBadge(
                          selectedBooking.status
                        )}`}
                      >
                        {selectedBooking.status}
                      </span>
                    </p>
                  </div>
                </div>

                {selectedBooking.trainer?.slots && (
                  <div>
                    <h5 className="font-semibold mb-2">Available Classes:</h5>
                    <div className="space-y-2">
                      {selectedBooking.trainer.slots.map((slot, index) => (
                        <div key={index} className="bg-base-200 p-3 rounded">
                          <p className="font-medium">{slot.slotName}</p>
                          <p className="text-sm text-base-content/70">
                            {slot.day} • {slot.time} • {slot.className}
                          </p>
                          <p className="text-sm">
                            Capacity: {slot.capacity} • Price: ${slot.price}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistics */}
      {trainerBookings.length > 0 && (
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="stat bg-base-100 rounded-lg border border-base-300">
            <div className="stat-title">Total Bookings</div>
            <div className="stat-value text-primary">
              {trainerBookings.length}
            </div>
          </div>
          <div className="stat bg-base-100 rounded-lg border border-base-300">
            <div className="stat-title">Completed</div>
            <div className="stat-value text-success">
              {trainerBookings.filter((b) => b.status === "completed").length}
            </div>
          </div>
          <div className="stat bg-base-100 rounded-lg border border-base-300">
            <div className="stat-title">Total Spent</div>
            <div className="stat-value text-info">
              $
              {trainerBookings.reduce(
                (sum, booking) => sum + (booking.amount || 0),
                0
              )}
            </div>
          </div>
          <div className="stat bg-base-100 rounded-lg border border-base-300">
            <div className="stat-title">Unique Trainers</div>
            <div className="stat-value text-warning">
              {new Set(trainerBookings.map((b) => b.trainerId)).size}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookedTrainer;
