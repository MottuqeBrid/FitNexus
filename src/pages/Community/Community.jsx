import { useEffect, useState } from "react";
import {
  FaArrowUp,
  FaArrowDown,
  FaUser,
  FaCalendarAlt,
  FaTag,
  FaComments,
  FaHeart,
  FaSearch,
  FaFilter,
  FaCrown,
  FaDumbbell,
  FaUserTie,
  FaStar,
} from "react-icons/fa";
import { IoIosPerson } from "react-icons/io";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const Community = () => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [votingPost, setVotingPost] = useState(null);

  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();

  const categories = [
    "All Categories",
    "Workout",
    "Nutrition",
    "Motivation",
    "Question",
    "Success Story",
    "General",
  ];

  useEffect(() => {
    fetchPosts();
  }, [page, selectedCategory]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      // Fetch all posts with author role information
      const res = await axiosSecure.get(`/forum/posts?page=${page}&limit=6`);
      setPosts(res.data.posts);
      setTotalPages(res.data.totalPages || Math.ceil(res.data.total / 6));
    } catch (err) {
      console.error("Failed to load posts", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load community posts",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (postId, voteType) => {
    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to vote on posts",
        showCancelButton: true,
        confirmButtonText: "Go to Login",
        cancelButtonText: "Cancel",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
      return;
    }

    setVotingPost(postId);
    try {
      const response = await axiosSecure.patch(`/forum/vote/${postId}`, {
        userId: user.email,
        voteType: voteType,
      });

      if (response.data.success) {
        fetchPosts();
        Swal.fire({
          icon: "success",
          title: "Success",
          text: `Post ${voteType}voted successfully!`,
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      console.error("Failed to vote", err);
      if (err.response?.status === 400) {
        Swal.fire({
          icon: "info",
          title: "Already Voted",
          text: "You have already voted on this post",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to vote on post",
        });
      }
    } finally {
      setVotingPost(null);
    }
  };

  // Get role badge component
  // eslint-disable-next-line no-unused-vars
  const getRoleBadge = (authorRole, authorEmail) => {
    if (!authorRole) return null;

    const roleConfig = {
      admin: {
        icon: FaCrown,
        text: "Admin",
        bgColor: "bg-gradient-to-r from-yellow-400 to-yellow-600",
        textColor: "text-white",
        borderColor: "border-yellow-500",
        title: "Site Administrator",
      },
      trainer: {
        icon: FaDumbbell,
        text: "Trainer",
        bgColor: "bg-gradient-to-r from-blue-500 to-blue-700",
        textColor: "text-white",
        borderColor: "border-blue-500",
        title: "Certified Trainer",
      },
      moderator: {
        icon: IoIosPerson,
        text: "Moderator",
        bgColor: "bg-gradient-to-r from-green-500 to-green-700",
        textColor: "text-white",
        borderColor: "border-green-500",
        title: "Community Moderator",
      },
    };

    const config = roleConfig[authorRole.toLowerCase()];
    if (!config) return null;

    const IconComponent = config.icon;

    return (
      <div
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border-2 ${config.bgColor} ${config.textColor} ${config.borderColor} shadow-lg`}
        title={config.title}
      >
        <IconComponent className="text-xs" />
        <span>{config.text}</span>
      </div>
    );
  };

  // Get author display with enhanced styling for special roles
  const getAuthorDisplay = (post) => {
    const hasSpecialRole =
      post.authorRole &&
      ["admin", "trainer", "moderator"].includes(post.authorRole.toLowerCase());

    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          {/* Author Avatar */}
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              hasSpecialRole
                ? "bg-gradient-to-r from-primary to-secondary text-white ring-2 ring-primary/30"
                : "bg-base-300 text-base-content"
            }`}
          >
            {post.authorPhoto ? (
              <img
                src={post.authorPhoto}
                alt={post.author}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <FaUser className="text-xs" />
            )}
          </div>

          {/* Author Name */}
          <span
            className={`font-medium ${
              hasSpecialRole
                ? "text-primary font-semibold"
                : "text-base-content"
            }`}
          >
            {post.author || "Anonymous"}
          </span>
        </div>

        {/* Role Badge */}
        {getRoleBadge(post.authorRole, post.authorEmail)}

        {/* Verified Badge for Special Roles */}
        {hasSpecialRole && (
          <div className="flex items-center" title="Verified Account">
            <FaStar className="text-yellow-500 text-xs" />
          </div>
        )}
      </div>
    );
  };

  // Filter posts based on search and category
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "" ||
      selectedCategory === "All Categories" ||
      post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Workout: "badge-error",
      Nutrition: "badge-success",
      Motivation: "badge-warning",
      Question: "badge-info",
      "Success Story": "badge-accent",
      General: "badge-neutral",
    };
    return colors[category] || "badge-ghost";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4 flex items-center justify-center gap-3">
            <FaComments className="text-white" />
            FitNexus Community
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join our vibrant fitness community! Share experiences, ask
            questions, and motivate each other on the journey to better health.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Search and Filter Section */}
        <div className="bg-base-100 rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search posts..."
                className="input input-bordered w-full pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <FaFilter className="text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="select select-bordered min-w-[150px]"
              >
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category === "All Categories" ? "" : category}
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats */}
            <div className="text-sm text-gray-600 bg-base-200 px-4 py-2 rounded-lg">
              {filteredPosts.length} posts found
            </div>
          </div>
        </div>

        {/* Role Legend */}
        <div className="bg-base-100 rounded-lg shadow-md p-4 mb-6">
          <h4 className="text-sm font-semibold mb-3 text-base-content/70">
            Community Roles:
          </h4>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              {getRoleBadge("admin")}
              <span className="text-base-content/60">Site Administrator</span>
            </div>
            <div className="flex items-center gap-2">
              {getRoleBadge("trainer")}
              <span className="text-base-content/60">Certified Trainer</span>
            </div>
            <div className="flex items-center gap-2">
              {getRoleBadge("moderator")}
              <span className="text-base-content/60">Community Moderator</span>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="flex items-center gap-3">
              <div className="loading loading-spinner loading-lg text-primary"></div>
              <span className="text-lg">Loading community posts...</span>
            </div>
          </div>
        ) : (
          <>
            {/* Posts Grid */}
            {filteredPosts.length === 0 ? (
              <div className="text-center py-20 bg-base-100 rounded-lg shadow-md">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-2xl font-semibold mb-2">No Posts Found</h3>
                <p className="text-base-content/60 mb-6">
                  {search || selectedCategory
                    ? "No posts match your search criteria. Try adjusting your filters."
                    : "Be the first to start a conversation in our community!"}
                </p>
                {search || selectedCategory ? (
                  <button
                    onClick={() => {
                      setSearch("");
                      setSelectedCategory("");
                    }}
                    className="btn btn-outline"
                  >
                    Clear Filters
                  </button>
                ) : null}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredPosts.map((post) => {
                  const hasSpecialRole =
                    post.authorRole &&
                    ["admin", "trainer", "moderator"].includes(
                      post.authorRole.toLowerCase()
                    );

                  return (
                    <div
                      key={post._id}
                      className={`bg-base-100 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
                        hasSpecialRole ? "ring-2 ring-primary/20 shadow-lg" : ""
                      }`}
                    >
                      {/* Special Role Header Bar */}
                      {hasSpecialRole && (
                        <div
                          className={`h-1 ${
                            post.authorRole?.toLowerCase() === "admin"
                              ? "bg-gradient-to-r from-yellow-400 to-yellow-600"
                              : post.authorRole?.toLowerCase() === "trainer"
                              ? "bg-gradient-to-r from-blue-500 to-blue-700"
                              : "bg-gradient-to-r from-green-500 to-green-700"
                          }`}
                        />
                      )}

                      {/* Post Header */}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-3 text-base-content">
                              {post.title}
                            </h3>

                            {/* Enhanced Author Section */}
                            <div className="flex items-center justify-between mb-2">
                              {getAuthorDisplay(post)}

                              {/* Category Badge */}
                              {post.category && (
                                <span
                                  className={`badge ${getCategoryColor(
                                    post.category
                                  )} badge-sm`}
                                >
                                  <FaTag className="mr-1 text-xs" />
                                  {post.category}
                                </span>
                              )}
                            </div>

                            {/* Date */}
                            <div className="flex items-center gap-1 text-sm text-base-content/60">
                              <FaCalendarAlt className="text-xs" />
                              <span>{formatDate(post.createdAt)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Post Content */}
                        <div className="mb-6">
                          <p className="text-base-content/80 leading-relaxed">
                            {post.content.length > 200
                              ? `${post.content.substring(0, 200)}...`
                              : post.content}
                          </p>
                        </div>

                        {/* Post Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-base-300">
                          {/* Voting */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => handleVote(post._id, "up")}
                              disabled={votingPost === post._id}
                              className="btn btn-sm btn-ghost text-green-600 hover:bg-green-50"
                              title="Upvote this post"
                            >
                              {votingPost === post._id ? (
                                <div className="loading loading-spinner loading-xs"></div>
                              ) : (
                                <FaArrowUp />
                              )}
                            </button>

                            <div className="flex items-center gap-1 px-3 py-1 bg-base-200 rounded-full">
                              <FaHeart className="text-red-500 text-xs" />
                              <span className="font-medium text-sm">
                                {post.votes || 0}
                              </span>
                            </div>

                            <button
                              onClick={() => handleVote(post._id, "down")}
                              disabled={votingPost === post._id}
                              className="btn btn-sm btn-ghost text-red-600 hover:bg-red-50"
                              title="Downvote this post"
                            >
                              {votingPost === post._id ? (
                                <div className="loading loading-spinner loading-xs"></div>
                              ) : (
                                <FaArrowDown />
                              )}
                            </button>
                          </div>

                          {/* Additional Info */}
                          <div className="text-xs text-base-content/50">
                            {post.voters?.length || 0} vote(s)
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-12 gap-4">
                <button
                  className="btn btn-outline"
                  disabled={page === 1}
                  onClick={() => setPage((prev) => prev - 1)}
                >
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`btn btn-sm ${
                          page === pageNum ? "btn-primary" : "btn-ghost"
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}
                </div>

                <button
                  className="btn btn-outline"
                  disabled={page === totalPages}
                  onClick={() => setPage((prev) => prev + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* Call to Action */}
        {!user && (
          <div className="mt-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Join Our Community!</h3>
            <p className="text-base-content/70 mb-6">
              Sign up to create posts, vote, and engage with our amazing fitness
              community.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate("/login")}
                className="btn btn-primary"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="btn btn-outline"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;
