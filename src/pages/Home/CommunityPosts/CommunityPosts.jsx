import React, { useState } from "react";
import { Link } from "react-router";
import { FaHeart, FaComment, FaShare, FaClock, FaUser } from "react-icons/fa";
import useAuth from "./../../../hooks/useAuth";

const CommunityPosts = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "5 Nutrition Tips for Muscle Gain",
      snippet:
        "Learn how to fuel your body for maximum muscle growth with these evidence-based nutrition strategies...",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop",
      author: "Sarah Johnson",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      timeAgo: "2 hours ago",
      likes: 24,
      comments: 8,
      category: "Nutrition",
      link: "/forum/post/1",
    },
    {
      id: 2,
      title: "Stretching: The Secret to Recovery",
      snippet:
        "Stretching isn't just for flexibility—it speeds up recovery and prevents injury. Here's your complete guide...",
      image:
        "https://i.ytimg.com/vi/exzv4-eXUL4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAcaWN_Kr05fQ_hdBlrSPOFlxnEtw",
      author: "Mike Chen",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      timeAgo: "5 hours ago",
      likes: 31,
      comments: 12,
      category: "Recovery",
      link: "/forum/post/2",
    },
    {
      id: 3,
      title: "Top 10 At-home Cardio Exercises",
      snippet:
        "No gym? No problem. Get your heart pumping with these easy at-home moves that require zero equipment...",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      author: "Emily Davis",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      timeAgo: "1 day ago",
      likes: 45,
      comments: 18,
      category: "Cardio",
      link: "/forum/post/3",
    },
    {
      id: 4,
      title: "Mental Health & Fitness: How They're Connected",
      snippet:
        "Explore the powerful link between physical fitness and mental well-being. Science-backed insights inside...",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop",
      author: "Dr. Alex Rivera",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      timeAgo: "2 days ago",
      likes: 67,
      comments: 25,
      category: "Mental Health",
      link: "/forum/post/4",
    },
    {
      id: 5,
      title: "How to Stay Consistent with Workouts",
      snippet:
        "Consistency is key. Here are some proven tips to build workout habits that stick for the long term...",
      image:
        "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=300&fit=crop",
      author: "Jessica Kim",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face",
      timeAgo: "3 days ago",
      likes: 52,
      comments: 16,
      category: "Motivation",
      link: "/forum/post/5",
    },
    {
      id: 6,
      title: "Guide to Proper Form in Lifting",
      snippet:
        "Avoid injuries and build more strength with these proper form techniques. Complete video guide included...",
      image:
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop",
      author: "Marcus Thompson",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
      timeAgo: "4 days ago",
      likes: 89,
      comments: 34,
      category: "Strength",
      link: "/forum/post/6",
    },
  ]);

  const [likedPosts, setLikedPosts] = useState(new Set());

  const handleLike = (postId) => {
    const newLikedPosts = new Set(likedPosts);
    // eslint-disable-next-line no-unused-vars
    const postIndex = posts.findIndex((post) => post.id === postId);

    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, likes: post.likes - 1 } : post
        )
      );
    } else {
      newLikedPosts.add(postId);
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1 } : post
        )
      );
    }

    setLikedPosts(newLikedPosts);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Nutrition: "bg-green-100 text-green-800",
      Recovery: "bg-blue-100 text-blue-800",
      Cardio: "bg-red-100 text-red-800",
      "Mental Health": "bg-purple-100 text-purple-800",
      Motivation: "bg-yellow-100 text-yellow-800",
      Strength: "bg-orange-100 text-orange-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <section className="py-16 bg-gradient-to-br from-base-100 to-base-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Latest From Our{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Community
            </span>
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Discover insights, tips, and inspiration from our amazing fitness
            community
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 6).map((post) => (
            <article
              key={post.id}
              className="group bg-base-100 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-base-300"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                      post.category
                    )}`}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-base-content truncate">
                      {post.author}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-base-content/60">
                      <FaClock className="w-3 h-3" />
                      {post.timeAgo}
                    </div>
                  </div>
                </div>

                {/* Title & Snippet */}
                <Link to={post.link} className="block mb-4 group/link">
                  <h3 className="text-xl font-bold mb-2 group-hover/link:text-primary transition-colors duration-200 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-base-content/70 line-clamp-3">
                    {post.snippet}
                  </p>
                </Link>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-base-300">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 text-sm transition-colors duration-200 ${
                        likedPosts.has(post.id)
                          ? "text-red-500"
                          : "text-base-content/60 hover:text-red-500"
                      }`}
                    >
                      <FaHeart
                        className={`w-4 h-4 ${
                          likedPosts.has(post.id) ? "fill-current" : ""
                        }`}
                      />
                      {post.likes}
                    </button>

                    <div className="flex items-center gap-1 text-sm text-base-content/60">
                      <FaComment className="w-4 h-4" />
                      {post.comments}
                    </div>
                  </div>

                  <Link
                    to={post.link}
                    className="text-primary font-medium text-sm hover:text-primary-focus transition-colors duration-200"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Join the Conversation</h3>
            <p className="text-base-content/70 mb-6">
              Share your fitness journey, ask questions, and connect with
              like-minded individuals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/classes"
                className="btn btn-primary btn-lg px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Explore All Posts
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="btn btn-outline btn-lg px-8 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Share Your Story
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityPosts;
