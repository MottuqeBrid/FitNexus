import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import {
  FaUser,
  FaBirthdayCake,
  FaGraduationCap,
  FaDumbbell,
  FaClock,
  FaCalendarAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaGlobe,
  FaStar,
  FaArrowLeft,
  FaBookOpen,
} from "react-icons/fa";

const TrainerDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();

  const { data: trainer = {}, isLoading } = useQuery({
    queryKey: ["trainer", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/trainers/apply/${id}`);
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (!trainer || !trainer._id) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold text-gray-600 mb-4">
          Trainer Not Found
        </h2>
        <Link to="/trainers" className="btn btn-primary">
          <FaArrowLeft />
          Back to Trainers
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Link
            to="/trainers"
            className="btn btn-ghost text-white mb-4 hover:bg-white/20"
          >
            <FaArrowLeft />
            Back to Trainers
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="avatar">
              <div className="w-32 h-32 rounded-full ring ring-white ring-offset-4">
                <img
                  src={trainer.photoURL || "/default-trainer.jpg"}
                  alt={trainer.fullName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/default-trainer.jpg";
                  }}
                />
              </div>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold mb-2">{trainer.fullName}</h1>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <FaStar className="text-yellow-300" />
                <span className="text-lg">Professional Trainer</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-lg">
                <FaGraduationCap />
                <span>
                  {trainer.yearsOfExperience || trainer.experience || 0} years
                  experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Section */}
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <h2 className="card-title text-2xl flex items-center gap-2">
                  <FaUser className="text-primary" />
                  About {trainer.fullName}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <FaBirthdayCake className="text-primary" />
                      <span>
                        <strong>Age:</strong> {trainer.age || "Not specified"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaGraduationCap className="text-primary" />
                      <span>
                        <strong>Experience:</strong>{" "}
                        {trainer.yearsOfExperience || trainer.experience || 0}{" "}
                        years
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaClock className="text-primary" />
                      <span>
                        <strong>Available Time:</strong>{" "}
                        {trainer.availableTime || "Not specified"}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <FaCalendarAlt className="text-primary mt-1" />
                      <div>
                        <strong>Available Days:</strong>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {trainer.availableDays &&
                          Array.isArray(trainer.availableDays) ? (
                            trainer.availableDays.map((day, index) => (
                              <span
                                key={index}
                                className="badge badge-outline badge-sm"
                              >
                                {typeof day === "string"
                                  ? day
                                  : day.label || day.value}
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-500">Not specified</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio Section */}
                {(trainer.bio || trainer.extraInfo) && (
                  <div className="mt-6">
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-3">
                      <FaBookOpen className="text-primary" />
                      Bio
                    </h3>
                    <p className="text-gray-600 leading-relaxed bg-base-200 p-4 rounded-lg overflow-auto">
                      {trainer.bio || trainer.extraInfo}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Skills Section */}
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <h2 className="card-title text-2xl flex items-center gap-2">
                  <FaDumbbell className="text-primary" />
                  Specialties & Skills
                </h2>
                <div className="flex flex-wrap gap-2 mt-4">
                  {trainer.skills &&
                  Array.isArray(trainer.skills) &&
                  trainer.skills.length > 0 ? (
                    trainer.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="badge badge-primary badge-lg"
                      >
                        {typeof skill === "string"
                          ? skill
                          : skill.label || skill.value}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">No skills specified</span>
                  )}
                </div>

                {/* Certifications */}
                {trainer.certifications && (
                  <div className="mt-6">
                    <h3 className="font-semibold text-lg mb-3">
                      Certifications
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {Array.isArray(trainer.certifications) ? (
                        trainer.certifications.map((cert, index) => (
                          <span
                            key={index}
                            className="badge badge-success badge-outline"
                          >
                            {typeof cert === "string"
                              ? cert
                              : cert.label || cert.value}
                          </span>
                        ))
                      ) : (
                        <span className="badge badge-success badge-outline">
                          {trainer.certifications}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Social Media */}
            {(trainer.socialLinks || trainer.socials) && (
              <div className="card bg-base-100 shadow-lg">
                <div className="card-body">
                  <h2 className="card-title text-2xl">
                    Connect with {trainer.fullName}
                  </h2>
                  <div className="flex flex-wrap gap-4 mt-4">
                    {(trainer.socialLinks?.facebook ||
                      trainer.socials?.facebook) && (
                      <a
                        href={
                          trainer.socialLinks?.facebook ||
                          trainer.socials?.facebook
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm text-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        <FaFacebook />
                        Facebook
                      </a>
                    )}
                    {(trainer.socialLinks?.instagram ||
                      trainer.socials?.instagram) && (
                      <a
                        href={
                          trainer.socialLinks?.instagram ||
                          trainer.socials?.instagram
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm text-pink-600 hover:bg-pink-600 hover:text-white"
                      >
                        <FaInstagram />
                        Instagram
                      </a>
                    )}
                    {(trainer.socialLinks?.twitter ||
                      trainer.socials?.twitter) && (
                      <a
                        href={
                          trainer.socialLinks?.twitter ||
                          trainer.socials?.twitter
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm text-blue-400 hover:bg-blue-400 hover:text-white"
                      >
                        <FaTwitter />
                        Twitter
                      </a>
                    )}
                    {trainer.socialLinks?.linkedin && (
                      <a
                        href={trainer.socialLinks.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm text-blue-700 hover:bg-blue-700 hover:text-white"
                      >
                        <FaLinkedin />
                        LinkedIn
                      </a>
                    )}
                    {trainer.socialLinks?.website && (
                      <a
                        href={trainer.socialLinks.website}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm text-gray-600 hover:bg-gray-600 hover:text-white"
                      >
                        <FaGlobe />
                        Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Booking Section */}
          <div className="space-y-6">
            <div className="card bg-base-100 shadow-lg sticky top-4">
              <div className="card-body">
                <h3 className="card-title text-xl text-center">
                  Book a Training Session
                </h3>
                <p className="text-sm text-gray-500 text-center mb-4">
                  Choose an available time slot to book your session
                </p>

                {trainer?.slots?.length ? (
                  <div className="space-y-3">
                    {trainer.slots.map((slot, i) => (
                      <Link
                        state={trainer}
                        to={`/booking/${trainer._id}?slot=${slot.slotName}`}
                        key={i}
                        className="btn btn-primary btn-block btn-sm justify-start"
                      >
                        <FaClock />
                        {slot.slotName}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FaClock className="text-4xl text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">
                      No slots available at the moment
                    </p>
                    <p className="text-sm text-gray-400 mt-2">
                      Please check back later or contact the trainer directly
                    </p>
                  </div>
                )}

                <div className="divider"></div>

                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-3">
                    Need more information?
                  </p>
                  <Link to="/trainers" className="btn btn-outline btn-sm">
                    View All Trainers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerDetails;
