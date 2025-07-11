import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AllTrainers = () => {
  const axiosSecure = useAxiosSecure();

  const { data: trainers = [], isLoading } = useQuery({
    queryKey: ["allTrainers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/trainers/public");
      return res.data;
    },
  });

  if (isLoading) return <div className="loading loading-lg mx-auto" />;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Meet Our Trainers 👯
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainers.map((trainer) => (
          <div key={trainer._id} className="card bg-base-100 shadow-md">
            <figure>
              <img
                src={trainer.photoURL}
                alt={trainer.fullName}
                className="w-full h-56 object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{trainer.fullName}</h2>
              <p>Age: {trainer.age}</p>
              <p>Experience: {trainer.experience || 0} years</p>
              <p>Available Time: {trainer.availableTime}</p>
              <p>
                Skills:{" "}
                {trainer.skills?.length ? trainer.skills.join(", ") : "N/A"}
              </p>
              <p>
                Available Days:{" "}
                {trainer.availableDays?.length
                  ? trainer.availableDays
                      .map((day) => day.label || day.value)
                      .join(", ")
                  : "N/A"}
              </p>
              <div className="flex gap-4 text-xl mt-2">
                {trainer.socials?.facebook && (
                  <a
                    href={trainer.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaFacebook />
                  </a>
                )}
                {trainer.socials?.instagram && (
                  <a
                    href={trainer.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaInstagram />
                  </a>
                )}
                {trainer.socials?.twitter && (
                  <a
                    href={trainer.socials.twitter}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaTwitter />
                  </a>
                )}
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Extra Info: {trainer.extraInfo || "N/A"}
              </p>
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
    </div>
  );
};

export default AllTrainers;
