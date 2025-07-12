import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaGlobe,
  FaCertificate,
  FaStar,
} from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AllTrainers = () => {
  const axiosSecure = useAxiosSecure();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["allTrainers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/trainers/public");
      console.log("API Response:", res.data); // Debug log
      return res.data;
    },
  });

  if (isLoading) return <div className="loading loading-lg mx-auto" />;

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

  // Handle different API response structures
  const trainers = Array.isArray(data)
    ? data
    : Array.isArray(data?.trainers)
    ? data.trainers
    : Array.isArray(data?.data)
    ? data.data
    : [];

  console.log("Processed trainers:", trainers); // Debug log

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <FaStar className="text-primary" />
          Meet Our Expert Trainers
          <FaStar className="text-primary" />
        </h2>
        <p className="text-gray-600 text-lg">
          Discover certified fitness professionals ready to help you achieve
          your goals
        </p>
        {trainers.length > 0 && (
          <div className="text-sm text-gray-600 bg-base-200 px-4 py-2 rounded-lg inline-block mt-4">
            {trainers.length} expert trainers available
          </div>
        )}
      </div>

      {trainers.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">
            No trainers available at the moment.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Refresh
          </button>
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
                <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {trainer.yearsOfExperience || trainer.experience || 0}y exp
                </div>
                {trainer.slots?.length > 0 && (
                  <div className="absolute top-2 left-2 bg-success text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {trainer.slots.length} slots
                  </div>
                )}
              </figure>
              <div className="card-body">
                <h2 className="card-title">{trainer.fullName}</h2>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Age:</span>
                    <span className="font-medium">{trainer.age}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Experience:</span>
                    <span className="font-medium">
                      {trainer.yearsOfExperience || trainer.experience || 0}{" "}
                      years
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Available Time:
                    </span>
                    <span className="font-medium text-xs">
                      {trainer.availableTime}
                    </span>
                  </div>
                </div>

                {/* Skills */}
                {trainer.skills?.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm font-semibold mb-2">Skills:</p>
                    <div className="flex flex-wrap gap-1">
                      {trainer.skills.slice(0, 4).map((skill, index) => {
                        const skillName =
                          typeof skill === "object" && skill !== null
                            ? skill.label || skill.value || skill.name
                            : skill;
                        return (
                          <span
                            key={index}
                            className="badge badge-primary badge-sm"
                          >
                            {skillName}
                          </span>
                        );
                      })}
                      {trainer.skills.length > 4 && (
                        <span className="text-xs text-gray-500">
                          +{trainer.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Available Days */}
                {trainer.availableDays?.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm font-semibold mb-2">
                      Available Days:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {trainer.availableDays.slice(0, 4).map((day, index) => {
                        const dayName =
                          typeof day === "object" && day !== null
                            ? day.label || day.value || day.name
                            : day;
                        return (
                          <span
                            key={index}
                            className="badge badge-outline badge-sm"
                          >
                            {dayName.substring(0, 3)}
                          </span>
                        );
                      })}
                      {trainer.availableDays.length > 4 && (
                        <span className="text-xs text-gray-500">
                          +{trainer.availableDays.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Social Media Links */}
                <div className="flex justify-center gap-3 mt-4">
                  {(trainer.socials?.facebook ||
                    trainer.socialLinks?.facebook) && (
                    <a
                      href={
                        trainer.socials?.facebook ||
                        trainer.socialLinks?.facebook
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors text-lg"
                      title="Facebook"
                    >
                      <FaFacebook />
                    </a>
                  )}
                  {(trainer.socials?.instagram ||
                    trainer.socialLinks?.instagram) && (
                    <a
                      href={
                        trainer.socials?.instagram ||
                        trainer.socialLinks?.instagram
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="text-pink-600 hover:text-pink-800 transition-colors text-lg"
                      title="Instagram"
                    >
                      <FaInstagram />
                    </a>
                  )}
                  {(trainer.socials?.twitter ||
                    trainer.socialLinks?.twitter) && (
                    <a
                      href={
                        trainer.socials?.twitter || trainer.socialLinks?.twitter
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:text-blue-600 transition-colors text-lg"
                      title="Twitter"
                    >
                      <FaTwitter />
                    </a>
                  )}
                  {(trainer.socials?.linkedin ||
                    trainer.socialLinks?.linkedin) && (
                    <a
                      href={
                        trainer.socials?.linkedin ||
                        trainer.socialLinks?.linkedin
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 hover:text-blue-900 transition-colors text-lg"
                      title="LinkedIn"
                    >
                      <FaLinkedin />
                    </a>
                  )}
                  {(trainer.socials?.website ||
                    trainer.socialLinks?.website) && (
                    <a
                      href={
                        trainer.socials?.website || trainer.socialLinks?.website
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-600 hover:text-gray-800 transition-colors text-lg"
                      title="Website"
                    >
                      <FaGlobe />
                    </a>
                  )}
                </div>

                {/* Additional Info */}
                <div className="mt-3 space-y-1">
                  {trainer.certifications && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FaCertificate className="text-yellow-500" />
                      <span>Certified</span>
                    </div>
                  )}
                  {trainer.specialization && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FaStar className="text-yellow-500" />
                      <span>{trainer.specialization}</span>
                    </div>
                  )}
                </div>

                {/* Bio Preview */}
                {trainer.bio && trainer.bio !== trainer.extraInfo && (
                  <p className="mt-2 text-xs text-gray-600 line-clamp-2">
                    {trainer.bio.length > 100
                      ? `${trainer.bio.substring(0, 100)}...`
                      : trainer.bio}
                  </p>
                )}
                <div className="card-actions justify-end mt-4">
                  <Link
                    to={`/trainers/${trainer._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    Know More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllTrainers;
