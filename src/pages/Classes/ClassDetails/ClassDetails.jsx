import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion as Motion } from "framer-motion";
import Swal from "sweetalert2";
import {
  FaDumbbell,
  FaHeart,
  FaHeartBroken,
  FaClock,
  FaCalendarAlt,
  FaDollarSign,
  FaUsers,
  FaUserGraduate,
  FaShare,
  FaBookmark,
  FaPlay,
  FaStar,
  FaEye,
  FaThumbsUp,
  FaThumbsDown,
  FaUser,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import Loading from "../../../Loading/Loading";

const ClassDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedPackage, setSelectedPackage] = useState("basic");

  // Fetch class details
  const {
    data: classData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["classDetails", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/classes/${id}`);
      return res.data;
    },
  });

  // Fetch user's interaction status
  const { data: userInteraction } = useQuery({
    queryKey: ["userClassInteraction", id, user?.email],
    queryFn: async () => {
      if (!user) return null;
      const res = await axiosSecure.get(
        `/classes/${id}/interaction?email=${user.email}`
      );
      return res.data;
    },
    enabled: !!user,
  });

  // Like/Dislike mutation
  const interactionMutation = useMutation({
    mutationFn: async ({ type }) => {
      const res = await axiosSecure.post(`/classes/${id}/interaction`, {
        type, // 'like' or 'dislike'
        userEmail: user.email,
        userName: user.displayName,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["classDetails", id]);
      queryClient.invalidateQueries(["userClassInteraction", id, user?.email]);
    },
    onError: (error) => {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: error.response?.data?.message || "Failed to update interaction",
      });
    },
  });

  // Packages configuration
  const packages = {
    basic: {
      name: "Basic Membership",
      price: 10,
      features: [
        "Access to gym facilities during regular operating hours",
        "Use of cardio and strength training equipment",
        "Access to locker rooms and showers",
        "Basic fitness consultation",
      ],
      color: "bg-blue-500",
      popular: false,
    },
    standard: {
      name: "Standard Membership",
      price: 50,
      features: [
        "All benefits of the basic membership",
        "Access to group fitness classes such as yoga, spinning, and Zumba",
        "Use of additional amenities like a sauna or steam room",
        "Monthly fitness assessment",
        "Nutrition guidance",
      ],
      color: "bg-green-500",
      popular: true,
    },
    premium: {
      name: "Premium Membership",
      price: 100,
      features: [
        "All benefits of the standard membership",
        "Access to personal training sessions with certified trainers",
        "Discounts on additional services such as massage therapy or nutrition counseling",
        "Priority booking for all classes",
        "Free guest passes (2 per month)",
        "24/7 gym access",
      ],
      color: "bg-purple-500",
      popular: false,
    },
  };

  const handleLike = () => {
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
    interactionMutation.mutate({ type: "like" });
  };

  const handleDislike = () => {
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
    interactionMutation.mutate({ type: "dislike" });
  };

  const handleBooking = () => {
    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to book this class",
        showCancelButton: true,
        confirmButtonText: "Login",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
      return;
    }

    // Navigate to payment page with class and package details
    const bookingData = {
      classId: id,
      className: classData.className,
      packageType: selectedPackage,
      packageName: packages[selectedPackage].name,
      price: packages[selectedPackage].price,
      trainerId: classData.trainers?.[0]?._id,
      trainerName: classData.trainers?.[0]?.fullName || classData.trainerName,
    };

    navigate("/payment", { state: bookingData });
  };

  if (isLoading) return <Loading />;

  if (isError || !classData) {
    return (
      <div className="text-center p-6 min-h-screen flex items-center justify-center">
        <div>
          <p className="text-red-500 text-lg mb-4">
            Failed to load class details.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/classes")}
          >
            Back to Classes
          </button>
        </div>
      </div>
    );
  }

  const {
    className,
    description,
    coverImage,
    schedule,
    price,
    capacity,
    trainers = [],
    trainerName,
    likes = 0,
    dislikes = 0,
    totalBookings = 0,
    selectedDays = [],
  } = classData;

  const userLiked = userInteraction?.type === "like";
  const userDisliked = userInteraction?.type === "dislike";

  return (
    <div className="min-h-screen bg-base-100">
      {/* Hero Section */}
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-96 bg-gradient-to-r from-primary to-secondary"
      >
        <div className="absolute inset-0">
          <img
            src={coverImage || "/default-class.jpg"}
            alt={className}
            className="w-full h-full object-cover opacity-20"
            onError={(e) => {
              e.target.src = "/default-class.jpg";
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <Motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl font-bold mb-4 flex items-center gap-3"
            >
              <FaDumbbell className="text-accent" />
              {className}
            </Motion.h1>
            <Motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl mb-6 opacity-90"
            >
              {description}
            </Motion.p>

            {/* Stats */}
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-6 text-sm"
            >
              <div className="flex items-center gap-2">
                <FaEye />
                <span>{totalBookings} bookings</span>
              </div>
              <div className="flex items-center gap-2">
                <FaThumbsUp />
                <span>{likes} likes</span>
              </div>
              <div className="flex items-center gap-2">
                <FaUsers />
                <span>Max {capacity} participants</span>
              </div>
            </Motion.div>
          </div>
        </div>
      </Motion.div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Class Information */}
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card bg-base-200 shadow-lg"
            >
              <div className="card-body">
                <h2 className="card-title text-2xl mb-4 flex items-center gap-2">
                  <FaDumbbell className="text-primary" />
                  Class Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <FaClock className="text-primary" />
                    <div>
                      <p className="font-semibold">Schedule</p>
                      <p className="text-gray-600">{schedule}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="text-primary" />
                    <div>
                      <p className="font-semibold">Available Days</p>
                      <p className="text-gray-600">
                        {selectedDays?.length
                          ? selectedDays
                              .map((day) => day.label || day.value || day)
                              .join(", ")
                          : "Check with trainer"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaDollarSign className="text-primary" />
                    <div>
                      <p className="font-semibold">Base Price</p>
                      <p className="text-gray-600">${price} per session</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaUsers className="text-primary" />
                    <div>
                      <p className="font-semibold">Capacity</p>
                      <p className="text-gray-600">{capacity} participants</p>
                    </div>
                  </div>
                </div>

                {/* Like/Dislike Section */}
                <div className="divider"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleLike}
                      disabled={interactionMutation.isPending}
                      className={`btn btn-sm ${
                        userLiked ? "btn-success" : "btn-outline btn-success"
                      } flex items-center gap-2`}
                    >
                      <FaThumbsUp />
                      Like ({likes})
                    </button>

                    <button
                      onClick={handleDislike}
                      disabled={interactionMutation.isPending}
                      className={`btn btn-sm ${
                        userDisliked ? "btn-error" : "btn-outline btn-error"
                      } flex items-center gap-2`}
                    >
                      <FaThumbsDown />
                      Dislike ({dislikes})
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">
                      <FaShare />
                    </button>
                    <button className="btn btn-ghost btn-sm">
                      <FaBookmark />
                    </button>
                  </div>
                </div>
              </div>
            </Motion.div>

            {/* Trainers Section */}
            {(trainers.length > 0 || trainerName) && (
              <Motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card bg-base-200 shadow-lg"
              >
                <div className="card-body">
                  <h2 className="card-title text-2xl mb-4 flex items-center gap-2">
                    <FaUserGraduate className="text-primary" />
                    {trainers.length > 1 ? "Trainers" : "Trainer"}
                  </h2>

                  {trainers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {trainers.map((trainer) => (
                        <div
                          key={trainer._id}
                          className="flex items-center gap-4 p-4 bg-base-100 rounded-lg"
                        >
                          <img
                            src={trainer.photoURL || "/default-trainer.jpg"}
                            alt={trainer.fullName}
                            className="w-16 h-16 rounded-full object-cover"
                            onError={(e) => {
                              e.target.src = "/default-trainer.jpg";
                            }}
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold">
                              {trainer.fullName}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {trainer.email}
                            </p>
                            <p className="text-sm text-gray-600">
                              {trainer.yearsOfExperience ||
                                trainer.experience ||
                                0}{" "}
                              years experience
                            </p>
                          </div>
                          <button
                            onClick={() => navigate(`/trainers/${trainer._id}`)}
                            className="btn btn-primary btn-sm"
                          >
                            <FaEye />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 p-4 bg-base-100 rounded-lg">
                      <div className="w-16 h-16 rounded-full bg-primary bg-opacity-20 flex items-center justify-center">
                        <FaUser className="text-primary text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{trainerName}</h3>
                        <p className="text-sm text-gray-600">
                          Professional Trainer
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Motion.div>
            )}
          </div>

          {/* Sidebar - Booking Section */}
          <div className="space-y-6">
            {/* Package Selection */}
            <Motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card bg-base-200 shadow-lg sticky top-6"
            >
              <div className="card-body">
                <h2 className="card-title text-xl mb-4 flex items-center gap-2">
                  <FaDollarSign className="text-primary" />
                  Choose Your Package
                </h2>

                <div className="space-y-3">
                  {Object.entries(packages).map(([key, pkg]) => (
                    <div
                      key={key}
                      className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedPackage === key
                          ? "border-primary bg-primary bg-opacity-10"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedPackage(key)}
                    >
                      {pkg.popular && (
                        <div className="absolute -top-2 left-4 bg-primary text-white px-2 py-1 rounded text-xs font-bold">
                          POPULAR
                        </div>
                      )}

                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold">{pkg.name}</h3>
                        <div className="text-right">
                          <span className="text-2xl font-bold">
                            ${pkg.price}
                          </span>
                          <span className="text-sm text-gray-600">/month</span>
                        </div>
                      </div>

                      <ul className="text-sm space-y-1">
                        {pkg.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <FaStar className="text-yellow-500 text-xs" />
                            {feature}
                          </li>
                        ))}
                        {pkg.features.length > 3 && (
                          <li className="text-gray-500 text-xs">
                            +{pkg.features.length - 3} more benefits
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Booking Button */}
                <button
                  onClick={handleBooking}
                  className="btn btn-primary w-full mt-6 flex items-center justify-center gap-2"
                >
                  <FaPlay />
                  Book Now - ${packages[selectedPackage].price}/month
                </button>

                <div className="text-center text-sm text-gray-600 mt-2">
                  <p>✓ Secure payment with Stripe</p>
                  <p>✓ Cancel anytime</p>
                  <p>✓ 7-day money back guarantee</p>
                </div>
              </div>
            </Motion.div>

            {/* Contact Information */}
            <Motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-base-200 shadow-lg"
            >
              <div className="card-body">
                <h2 className="card-title text-lg mb-4">Need Help?</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <FaEnvelope className="text-primary" />
                    <span>support@fitnexus.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaPhone className="text-primary" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                </div>
                <button className="btn btn-outline btn-sm mt-4 w-full">
                  Contact Support
                </button>
              </div>
            </Motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassDetails;
