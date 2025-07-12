import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaGlobe,
  FaDumbbell,
  FaCalendarAlt,
  FaClock,
  FaGraduationCap,
  FaStar,
  FaEye,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AllTrainers = () => {
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 6;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["allTrainers", page, search],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/trainers/public?page=${page}&limit=${limit}&search=${search}`
      );
      console.log(res.data);
      return res.data;
    },
    keepPreviousData: true,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center p-6">
        <p className="text-red-500 text-lg">Failed to load trainers.</p>
        <button
          className="btn btn-primary mt-4"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  const { trainers = [], totalPages = 1, totalTrainers = 0 } = data || {};

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <FaDumbbell className="text-primary" />
          Meet Our Expert Trainers
          <FaDumbbell className="text-primary" />
        </h2>
        <p className="text-gray-600 text-lg">
          Discover certified fitness professionals ready to help you achieve
          your goals
        </p>
      </div>

      {/* Search and Stats Section */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search trainers by name or skills..."
              className="input input-bordered w-full max-w-md pl-4 pr-4"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="text-sm text-gray-600 bg-base-200 px-4 py-2 rounded-lg">
          {totalTrainers} expert trainers available
        </div>
      </div>

      {/* Trainers Grid */}
      {trainers.length === 0 ? (
        <div className="text-center py-12">
          <FaDumbbell className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg mb-4">
            {search
              ? "No trainers found matching your search."
              : "No trainers available at the moment."}
          </p>
          {search && (
            <button className="btn btn-outline" onClick={() => setSearch("")}>
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainers.map((trainer) => (
            <div
              key={trainer._id}
              className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <figure className="relative">
                <img
                  src={trainer.photoURL || "/default-trainer.jpg"}
                  alt={trainer.fullName}
                  className="w-full h-56 object-cover"
                  onError={(e) => {
                    e.target.src = "/default-trainer.jpg";
                  }}
                />
                <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <FaGraduationCap />
                  {trainer.yearsOfExperience || trainer.experience || 0}y
                </div>
              </figure>

              <div className="card-body p-4">
                <h2 className="card-title text-lg font-bold flex items-center gap-2">
                  {trainer.fullName}
                  {trainer.certifications && (
                    <FaStar
                      className="text-yellow-500 text-sm"
                      title="Certified Trainer"
                    />
                  )}
                </h2>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaGraduationCap className="text-primary" />
                    <span>
                      {trainer.yearsOfExperience || trainer.experience || 0}{" "}
                      years experience
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600">
                    <FaClock className="text-primary" />
                    <span>{trainer.availableTime}</span>
                  </div>

                  <div className="flex items-start gap-2 text-gray-600">
                    <FaCalendarAlt className="text-primary mt-0.5" />
                    <span className="text-xs">
                      {trainer.availableDays?.length
                        ? trainer.availableDays
                            .map((day) => day.label || day.value || day)
                            .join(", ")
                        : "Schedule TBD"}
                    </span>
                  </div>
                </div>

                {/* Skills */}
                {trainer.skills?.length > 0 && (
                  <div className="mt-3">
                    <div className="flex items-center gap-2 mb-2">
                      <FaDumbbell className="text-primary text-sm" />
                      <span className="text-sm font-semibold">
                        Specialties:
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {trainer.skills.slice(0, 3).map((skill, index) => (
                        <span
                          key={index}
                          className="badge badge-outline badge-sm"
                        >
                          {skill.label || skill.value || skill}
                        </span>
                      ))}
                      {trainer.skills.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{trainer.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Bio Preview */}
                {trainer.bio && (
                  <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                    {trainer.bio}
                  </p>
                )}

                {/* Social Links */}
                <div className="flex gap-3 text-lg mt-3 justify-center">
                  {trainer.socialLinks?.facebook && (
                    <a
                      href={trainer.socialLinks.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                      title="Facebook"
                    >
                      <FaFacebook />
                    </a>
                  )}
                  {trainer.socialLinks?.instagram && (
                    <a
                      href={trainer.socialLinks.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-pink-600 hover:text-pink-800 transition-colors"
                      title="Instagram"
                    >
                      <FaInstagram />
                    </a>
                  )}
                  {trainer.socialLinks?.twitter && (
                    <a
                      href={trainer.socialLinks.twitter}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:text-blue-600 transition-colors"
                      title="Twitter"
                    >
                      <FaTwitter />
                    </a>
                  )}
                  {trainer.socialLinks?.linkedin && (
                    <a
                      href={trainer.socialLinks.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 hover:text-blue-900 transition-colors"
                      title="LinkedIn"
                    >
                      <FaLinkedin />
                    </a>
                  )}
                  {trainer.socialLinks?.website && (
                    <a
                      href={trainer.socialLinks.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-600 hover:text-gray-800 transition-colors"
                      title="Website"
                    >
                      <FaGlobe />
                    </a>
                  )}

                  {/* Fallback to old socials structure */}
                  {trainer.socials?.facebook && (
                    <a
                      href={trainer.socials.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                      title="Facebook"
                    >
                      <FaFacebook />
                    </a>
                  )}
                  {trainer.socials?.instagram && (
                    <a
                      href={trainer.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-pink-600 hover:text-pink-800 transition-colors"
                      title="Instagram"
                    >
                      <FaInstagram />
                    </a>
                  )}
                  {trainer.socials?.twitter && (
                    <a
                      href={trainer.socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:text-blue-600 transition-colors"
                      title="Twitter"
                    >
                      <FaTwitter />
                    </a>
                  )}
                </div>

                {/* Action Button */}
                <div className="card-actions justify-center mt-4">
                  <Link
                    to={`/trainers/${trainer._id}`}
                    className="btn btn-primary btn-sm flex items-center gap-2 hover:btn-primary-focus"
                  >
                    <FaEye />
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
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
            <FaChevronLeft />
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
            <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default AllTrainers;
