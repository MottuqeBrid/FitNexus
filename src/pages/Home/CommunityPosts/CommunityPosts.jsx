import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const CommunityPosts = () => {
  // You can replace this with dynamic fetch from backend (MongoDB, Firebase, etc.)
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "5 Nutrition Tips for Muscle Gain",
      snippet: "Learn how to fuel your body for maximum muscle growth...",
      image: "https://source.unsplash.com/400x300/?nutrition,fitness",
      link: "/forum/post/1",
    },
    {
      id: 2,
      title: "Stretching: The Secret to Recovery",
      snippet:
        "Stretching isn’t just for flexibility—it speeds up recovery and prevents injury...",
      image: "https://source.unsplash.com/400x300/?stretching,yoga",
      link: "/forum/post/2",
    },
    {
      id: 3,
      title: "Top 10 At-home Cardio Exercises",
      snippet:
        "No gym? No problem. Get your heart pumping with these easy at-home moves...",
      image: "https://source.unsplash.com/400x300/?cardio,workout",
      link: "/forum/post/3",
    },
    {
      id: 4,
      title: "Mental Health & Fitness: How They’re Connected",
      snippet:
        "Explore the link between physical fitness and mental well-being...",
      image: "https://source.unsplash.com/400x300/?mental-health,fitness",
      link: "/forum/post/4",
    },
    {
      id: 5,
      title: "How to Stay Consistent with Workouts",
      snippet:
        "Consistency is key. Here are some proven tips to build workout habits...",
      image: "https://source.unsplash.com/400x300/?fitness,motivation",
      link: "/forum/post/5",
    },
    {
      id: 6,
      title: "Guide to Proper Form in Lifting",
      snippet:
        "Avoid injuries and build more strength with these proper form techniques...",
      image: "https://source.unsplash.com/400x300/?gym,lifting",
      link: "/forum/post/6",
    },
  ]);

  return (
    <section className="py-16 bg-base-100">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Latest From Our <span className="text-accent">Community</span>
        </h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 6).map((post) => (
            <div
              key={post.id}
              className="bg-base-200 rounded-xl shadow-md overflow-hidden"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 flex flex-col justify-between h-[200px]">
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{post.snippet}</p>
                <Link
                  to={post.link}
                  className="text-accent font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/forum" className="btn btn-outline text-accent">
            Explore All Community Posts
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CommunityPosts;
