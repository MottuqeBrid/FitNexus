import React, { useState, useEffect } from "react";
import {
  FaStar,
  FaUser,
  FaCalendarAlt,
  FaComment,
  FaFilter,
  FaSearch,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../Loading/Loading";

const Review = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // all, 5star, 4star, 3star, 2star, 1star
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest"); // newest, oldest, highest, lowest
  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  });

  useEffect(() => {
    fetchReviews();
  }, [user?.email]);

  const fetchReviews = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);
      // First get trainer ID from user email
      const trainerResponse = await axiosSecure.get(
        `/trainers/apply/byEmail/${user.email}`
      );
      const trainerId = trainerResponse.data._id;
      console.log("Trainer ID:", trainerId);

      // Then fetch reviews for this trainer
      const reviewsResponse = await axiosSecure.get(
        `/reviews/by-trainer/${trainerId}`
      );

      if (reviewsResponse.data.success) {
        const reviewsData = reviewsResponse.data.reviews;
        setReviews(reviewsData);
        calculateStats(reviewsData);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
      setError("Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (reviewsData) => {
    const totalReviews = reviewsData.length;
    const averageRating =
      totalReviews > 0
        ? reviewsData.reduce((sum, review) => sum + review.rating, 0) /
          totalReviews
        : 0;

    const ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviewsData.forEach((review) => {
      ratingDistribution[review.rating]++;
    });

    setStats({ totalReviews, averageRating, ratingDistribution });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-gray-300" />);
      }
    }
    return stars;
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return "text-green-600";
    if (rating >= 3.5) return "text-yellow-600";
    if (rating >= 2.5) return "text-orange-600";
    return "text-red-600";
  };

  const filteredAndSortedReviews = reviews
    .filter((review) => {
      const matchesSearch =
        review.comment?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.userName?.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchesSearch) return false;

      if (filter === "all") return true;
      return review.rating === parseInt(filter.replace("star", ""));
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "highest":
          return b.rating - a.rating;
        case "lowest":
          return a.rating - b.rating;
        default: // newest
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Reviews</h1>
        <p className="text-base-content/70">
          View and analyze feedback from your clients
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="alert alert-error mb-6">
          <span>{error}</span>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="stat bg-base-100 rounded-lg border border-base-300 shadow-sm">
          <div className="stat-title">Total Reviews</div>
          <div className="stat-value text-primary">{stats.totalReviews}</div>
        </div>

        <div className="stat bg-base-100 rounded-lg border border-base-300 shadow-sm">
          <div className="stat-title">Average Rating</div>
          <div className={`stat-value ${getRatingColor(stats.averageRating)}`}>
            {stats.averageRating.toFixed(1)}
          </div>
          <div className="stat-desc flex">
            {renderStars(stats.averageRating)}
          </div>
        </div>

        <div className="stat bg-base-100 rounded-lg border border-base-300 shadow-sm">
          <div className="stat-title">5-Star Reviews</div>
          <div className="stat-value text-success">
            {stats.ratingDistribution[5]}
          </div>
          <div className="stat-desc">
            {stats.totalReviews > 0
              ? Math.round(
                  (stats.ratingDistribution[5] / stats.totalReviews) * 100
                )
              : 0}
            % of total
          </div>
        </div>

        <div className="stat bg-base-100 rounded-lg border border-base-300 shadow-sm">
          <div className="stat-title">Recent Reviews</div>
          <div className="stat-value text-info">
            {
              reviews.filter(
                (r) =>
                  new Date(r.createdAt) >
                  new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
              ).length
            }
          </div>
          <div className="stat-desc">Last 7 days</div>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="bg-base-100 rounded-lg p-6 mb-6 border border-base-300">
        <h3 className="text-lg font-semibold mb-4">Rating Distribution</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-4">
              <div className="flex items-center gap-1 w-16">
                <span>{rating}</span>
                <FaStar className="text-yellow-400 text-sm" />
              </div>
              <div className="flex-1 bg-base-300 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{
                    width:
                      stats.totalReviews > 0
                        ? `${
                            (stats.ratingDistribution[rating] /
                              stats.totalReviews) *
                            100
                          }%`
                        : "0%",
                  }}
                />
              </div>
              <span className="w-12 text-sm text-base-content/70">
                {stats.ratingDistribution[rating]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-base-100 rounded-lg p-4 mb-6 border border-base-300">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/40" />
            <input
              type="text"
              placeholder="Search reviews by comment or reviewer name..."
              className="input input-bordered w-full pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 flex-wrap">
            {[
              { key: "all", label: "All", count: reviews.length },
              { key: "5star", label: "5★", count: stats.ratingDistribution[5] },
              { key: "4star", label: "4★", count: stats.ratingDistribution[4] },
              { key: "3star", label: "3★", count: stats.ratingDistribution[3] },
              { key: "2star", label: "2★", count: stats.ratingDistribution[2] },
              { key: "1star", label: "1★", count: stats.ratingDistribution[1] },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`btn btn-sm ${
                  filter === key ? "btn-primary" : "btn-outline"
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <select
            className="select select-bordered select-sm"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      {filteredAndSortedReviews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl text-base-content/20 mb-4">⭐</div>
          <h3 className="text-xl font-semibold mb-2">
            {searchTerm || filter !== "all"
              ? "No reviews found"
              : "No reviews yet"}
          </h3>
          <p className="text-base-content/60">
            {searchTerm || filter !== "all"
              ? "Try adjusting your search or filter criteria"
              : "Your client reviews will appear here once you start getting feedback"}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredAndSortedReviews.map((review) => (
            <div
              key={review._id}
              className="card bg-base-100 shadow-md border border-base-300 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="card-body p-6">
                {/* Review Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                      <img
                        src={
                          review.userPhoto || "https://via.placeholder.com/48"
                        }
                        alt={review.userName}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{review.userName}</h4>
                        <p className="text-sm text-base-content/60">
                          {review.userEmail}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-1">
                          {renderStars(review.rating)}
                          <span className="ml-2 font-medium">
                            {review.rating}/5
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-base-content/60">
                          <FaCalendarAlt />
                          <span>
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Review Content */}
                <div className="bg-base-200/50 rounded-lg p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <FaComment className="text-primary mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-base-content/90 leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Review Footer */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-base-300">
                  <div className="text-sm text-base-content/60">
                    Review ID: {review._id.slice(-8)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`badge ${
                        review.rating >= 4
                          ? "badge-success"
                          : review.rating >= 3
                          ? "badge-warning"
                          : "badge-error"
                      }`}
                    >
                      {review.rating >= 4
                        ? "Positive"
                        : review.rating >= 3
                        ? "Neutral"
                        : "Needs Improvement"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination could be added here if needed */}
    </div>
  );
};

export default Review;
