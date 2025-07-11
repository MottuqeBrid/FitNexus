import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const TrainerDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();

  const { data: trainer = {}, isLoading } = useQuery({
    queryKey: ["trainer", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/trainers/apply/${id}`);
      console.log("Trainer Details:", res.data);
      return res.data;
    },
  });

  if (isLoading) return <div className="loading loading-lg mx-auto" />;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Trainer Info */}
        <div className="col-span-2 space-y-4">
          <img
            src={trainer.photoURL}
            alt={trainer.fullName}
            className="rounded-lg w-full h-80 object-cover"
          />
          <h2 className="text-3xl font-bold">{trainer.fullName}</h2>
          <p>
            <strong>Age:</strong> {trainer.age}
          </p>
          <p>
            <strong>Experience:</strong> {trainer.experience || 0} years
          </p>
          <p>
            <strong>Skills:</strong> {trainer.skills?.join(", ")}
          </p>
          <p>
            <strong>Available Time:</strong> {trainer.availableTime}
          </p>
          <p>
            <strong>Available Days:</strong>{" "}
            {trainer.availableDays?.map((d) => d.label || d.value).join(", ")}
          </p>
          <p>
            <strong>Bio:</strong> {trainer.extraInfo || "N/A"}
          </p>
        </div>

        {/* Slots + Become a Trainer CTA */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            Available Slots for Training
          </h3>
          <p className="text-sm text-gray-500">
            Click on a slot to book a session.
          </p>
          {trainer?.slots?.length ? (
            <div className="flex flex-wrap gap-2">
              {trainer.slots?.map((slot, i) => (
                <Link
                  state={trainer}
                  to={`/booking/${trainer._id}?slot=${slot.slotName}`}
                  key={i}
                  className="btn btn-accent btn-sm"
                >
                  {slot.slotName}
                </Link>
              ))}
            </div>
          ) : (
            <p>No slots available.</p>
          )}

          {/* <div className="divider" /> */}
        </div>
      </div>
    </div>
  );
};

export default TrainerDetails;
