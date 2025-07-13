import { useEffect, useState } from "react";
import { FaArrowUp, FaPlus, FaEdit, FaTrash, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";

const ForumPage = () => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "",
  });

  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        // Fetch only user's own posts
        const res = await axiosSecure.get(
          `/forum/posts?page=${page}&limit=10&author=${user?.email}`
        );
        setPosts(res.data.posts);
        setTotalPages(Math.ceil(res.data.total / 10));
      } catch (err) {
        console.error("Failed to load posts", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to load your posts",
        });
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchPosts();
    }
  }, [page, axiosSecure, user?.email]);

  const handleAddPost = async (e) => {
    e.preventDefault();
    if (!user) {
      return navigate("/login");
    }
    try {
      const postData = {
        ...newPost,
        author: user.displayName || user.email,
        authorEmail: user.email,
      };

      await axiosSecure.post("/forum/posts", postData);
      setNewPost({ title: "", content: "", category: "" });
      setShowAddModal(false);

      // Refresh posts - fetch user's posts only
      const res = await axiosSecure.get(
        `/forum/posts?page=${page}&limit=10&author=${user?.email}`
      );
      setPosts(res.data.posts);
      setTotalPages(Math.ceil(res.data.total / 10));

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Post created successfully!",
      });
    } catch (err) {
      console.error("Failed to create post", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to create post",
      });
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setNewPost({
      title: post.title,
      content: post.content,
      category: post.category || "",
    });
    setShowEditModal(true);
  };

  const handleUpdatePost = async (e) => {
    e.preventDefault();
    try {
      await axiosSecure.patch(`/forum/posts/${editingPost._id}`, newPost);
      setNewPost({ title: "", content: "", category: "" });
      setEditingPost(null);
      setShowEditModal(false);

      // Refresh posts - fetch user's posts only
      const res = await axiosSecure.get(
        `/forum/posts?page=${page}&limit=10&author=${user?.email}`
      );
      setPosts(res.data.posts);
      setTotalPages(Math.ceil(res.data.total / 10));

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Post updated successfully!",
      });
    } catch (err) {
      console.error("Failed to update post", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update post",
      });
    }
  };

  const handleDeletePost = async (postId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.delete(`/forum/posts/${postId}`);

        // Refresh posts - fetch user's posts only
        const res = await axiosSecure.get(
          `/forum/posts?page=${page}&limit=10&author=${user?.email}`
        );
        setPosts(res.data.posts);
        setTotalPages(Math.ceil(res.data.total / 10));

        Swal.fire("Deleted!", "Your post has been deleted.", "success");
      } catch (err) {
        console.error("Failed to delete post", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete post",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-4xl font-bold mb-2">My Community Posts</h2>
            <p className="">
              Manage your forum posts and community contributions
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn flex items-center gap-2 px-6 py-3 rounded-lg font-semibold btn-accent transition-all duration-200 transform hover:scale-105"
          >
            <FaPlus /> Create New Post
          </button>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="loading loading-spinner loading-lg text-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Posts Table */}
            {posts.length === 0 ? (
              <div className="text-center py-20 bg-base-100 rounded-lg shadow-md">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold mb-2">
                  No Posts Created Yet
                </h3>
                <p className="text-base-content/60 mb-6">
                  Create your first community post to get started!
                </p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="btn btn-primary"
                >
                  Create First Post
                </button>
              </div>
            ) : (
              <div className="bg-base-100 rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="table w-full">
                    <thead className="bg-base-200">
                      <tr>
                        <th className="text-left font-semibold">Title</th>
                        <th className="text-left font-semibold">Category</th>
                        <th className="text-left font-semibold">Content</th>
                        <th className="text-center font-semibold">Votes</th>
                        <th className="text-center font-semibold">Created</th>
                        <th className="text-center font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {posts.map((post, index) => (
                        <tr
                          key={post._id}
                          className={index % 2 === 0 ? "bg-base-50" : ""}
                        >
                          <td className="font-medium max-w-xs">
                            <div className="truncate" title={post.title}>
                              {post.title}
                            </div>
                          </td>
                          <td>
                            {post.category ? (
                              <span className="badge badge-primary badge-sm">
                                {post.category}
                              </span>
                            ) : (
                              <span className="text-base-content/60">-</span>
                            )}
                          </td>
                          <td className="max-w-md">
                            <div className="truncate" title={post.content}>
                              {post.content.length > 80
                                ? `${post.content.substring(0, 80)}...`
                                : post.content}
                            </div>
                          </td>
                          <td className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div className="flex items-center gap-1">
                                <FaArrowUp className="text-green-600 text-xs" />
                                <span className="text-sm font-medium">
                                  {post.votes || 0}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="text-center text-sm">
                            {new Date(post.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </td>
                          <td className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleEditPost(post)}
                                className="btn btn-sm btn-ghost text-blue-600 hover:bg-blue-50"
                                title="Edit Post"
                              >
                                <FaEdit className="text-sm" />
                              </button>
                              <button
                                onClick={() => handleDeletePost(post._id)}
                                className="btn btn-sm btn-ghost text-red-600 hover:bg-red-50"
                                title="Delete Post"
                              >
                                <FaTrash className="text-sm" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Stats */}
                <div className="px-6 py-4 bg-base-200 border-t">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-base-content/60">
                      Showing {posts.length} of your community posts
                    </span>
                    <span className="text-base-content/60">
                      Total votes received:{" "}
                      {posts.reduce((sum, post) => sum + (post.votes || 0), 0)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-8 gap-4">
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

        {/* Add Post Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Create New Post
                  </h3>
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      setNewPost({ title: "", content: "", category: "" });
                    }}
                    className="btn btn-ghost btn-sm"
                  >
                    <FaTimes className="text-gray-600" />
                  </button>
                </div>

                <form onSubmit={handleAddPost} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={newPost.title}
                      onChange={(e) =>
                        setNewPost({ ...newPost, title: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter post title..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={newPost.category}
                      onChange={(e) =>
                        setNewPost({ ...newPost, category: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Category</option>
                      <option value="Workout">Workout</option>
                      <option value="Nutrition">Nutrition</option>
                      <option value="Motivation">Motivation</option>
                      <option value="Question">Question</option>
                      <option value="Success Story">Success Story</option>
                      <option value="General">General</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content *
                    </label>
                    <textarea
                      value={newPost.content}
                      onChange={(e) =>
                        setNewPost({ ...newPost, content: e.target.value })
                      }
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      placeholder="Share your thoughts, ask questions, or start a discussion..."
                      required
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 btn btn-primary bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
                    >
                      Create Post
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddModal(false);
                        setNewPost({ title: "", content: "", category: "" });
                      }}
                      className="flex-1 btn btn-outline"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Edit Post Modal */}
        {showEditModal && editingPost && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Edit Post
                  </h3>
                  <button
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingPost(null);
                      setNewPost({ title: "", content: "", category: "" });
                    }}
                    className="btn btn-ghost btn-sm"
                  >
                    <FaTimes className="text-gray-600" />
                  </button>
                </div>

                <form onSubmit={handleUpdatePost} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={newPost.title}
                      onChange={(e) =>
                        setNewPost({ ...newPost, title: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter post title..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={newPost.category}
                      onChange={(e) =>
                        setNewPost({ ...newPost, category: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Category</option>
                      <option value="Workout">Workout</option>
                      <option value="Nutrition">Nutrition</option>
                      <option value="Motivation">Motivation</option>
                      <option value="Question">Question</option>
                      <option value="Success Story">Success Story</option>
                      <option value="General">General</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content *
                    </label>
                    <textarea
                      value={newPost.content}
                      onChange={(e) =>
                        setNewPost({ ...newPost, content: e.target.value })
                      }
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      placeholder="Share your thoughts, ask questions, or start a discussion..."
                      required
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 btn btn-primary bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
                    >
                      Update Post
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowEditModal(false);
                        setEditingPost(null);
                        setNewPost({ title: "", content: "", category: "" });
                      }}
                      className="flex-1 btn btn-outline"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForumPage;
