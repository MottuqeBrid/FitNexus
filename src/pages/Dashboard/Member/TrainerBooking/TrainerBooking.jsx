import {
  useSearchParams,
  useParams,
  useNavigate,
  useLocation,
} from "react-router";
import { useForm } from "react-hook-form";
import useAuth from "../../../../hooks/useAuth";
import { useState } from "react";

const TrainerBooking = () => {
  const [searchParams] = useSearchParams();
  const { id } = useParams();
  const slotName = searchParams.get("slot");
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const location = useLocation();
  console.log(location.state);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      trainerName: location.state?.fullName || "",
      fullName: user?.displayName || "",
      email: user?.email || "",
      slotName,
      trainerId: id,
      phone: "",
      package: "",
    },
  });

  const navigate = useNavigate();

  const handlePackageSelect = (pkg) => {
    setValue("package", pkg);
  };

  const onSubmit = async (data) => {
    const modifyData = {
      ...data,
      price:
        data.package === "Basic" ? 10 : data.package === "Standard" ? 50 : 100,
      userId: user?.uid,
      bookedAt: new Date(),
      status: "pending",
    };
    setIsSubmitting(true);
    navigate("/payment", { state: { ...modifyData } });
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-base-200 rounded-lg mt-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Book a Trainer</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card bg-base-200 shadow-md p-4 border">
          <h3 className="text-xl font-semibold mb-2">Basic Package</h3>
          <ul className="text-sm list-disc list-inside text-gray-600 mb-3">
            <li>Access to gym facilities during regular hours</li>
            <li>Use of cardio and strength training equipment</li>
            <li>Access to locker rooms and showers</li>
          </ul>
          <p className="font-bold text-lg mb-4">Price: $10</p>
          <button
            className="btn btn-sm btn-accent"
            onClick={() => handlePackageSelect("Basic")}
          >
            Choose Basic
          </button>
        </div>

        <div className="card bg-base-200 shadow-md p-4 border">
          <h3 className="text-xl font-semibold mb-2">Standard Package</h3>
          <ul className="text-sm list-disc list-inside text-gray-600 mb-3">
            <li>All benefits of the Basic Package</li>
            <li>Access to group fitness classes</li>
            <li>Use of additional amenities (sauna/steam room)</li>
          </ul>
          <p className="font-bold text-lg mb-4">Price: $50</p>
          <button
            className="btn btn-sm btn-accent"
            onClick={() => handlePackageSelect("Standard")}
          >
            Choose Standard
          </button>
        </div>

        <div className="card bg-base-200 shadow-md p-4 border">
          <h3 className="text-xl font-semibold mb-2">Premium Package</h3>
          <ul className="text-sm list-disc list-inside text-gray-600 mb-3">
            <li>All benefits of the Standard Package</li>
            <li>Access to personal training sessions</li>
            <li>Discounts on massage & nutrition counseling</li>
          </ul>
          <p className="font-bold text-lg mb-4">Price: $100</p>
          <button
            className="btn btn-sm btn-accent"
            onClick={() => handlePackageSelect("Premium")}
          >
            Choose Premium
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          {...register("fullName", { required: true })}
          placeholder="Your Name"
          className="input input-bordered w-full"
        />
        <input
          type="email"
          {...register("email", { required: true })}
          className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
          readOnly
        />

        <input
          type="text"
          {...register("phone", { required: true })}
          placeholder="Phone Number"
          className="input input-bordered w-full"
        />

        <input
          type="text"
          {...register("package", { required: true })}
          className="input input-bordered w-full bg-gray-100"
          placeholder="Selected Package"
          readOnly
        />
        {errors.package && <p className="text-red-500">Package is required</p>}

        <textarea
          {...register("message")}
          placeholder="Any additional message..."
          className="textarea textarea-bordered w-full"
        />

        <input
          type="text"
          {...register("slotName")}
          className="input input-bordered w-full bg-gray-100"
          readOnly
        />

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Booking..." : "Book Now"}
        </button>
      </form>
    </div>
  );
};

export default TrainerBooking;
