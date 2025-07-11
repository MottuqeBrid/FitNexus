import { useForm, Controller } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Select from "react-select";
import Swal from "sweetalert2";

const skillsOptions = ["Yoga", "Cardio", "Strength", "HIIT", "Zumba"].map(
  (s) => ({ value: s, label: s })
);
const daysOptions = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
  (d) => ({ value: d, label: d })
);

const UpdateTrainer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const { data: trainer = {}, isLoading } = useQuery({
    queryKey: ["trainer", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/trainers/apply/${id}`);
      return res.data;
    },
  });

  const { register, handleSubmit, control } = useForm();

  const mutation = useMutation({
    mutationFn: (updated) => axiosSecure.put(`/trainers/apply/${id}`, updated),
    onSuccess: () => {
      Swal.fire("Success", "Trainer updated successfully", "success");
      navigate("/dashboard/admin/applied-trainers");
    },
    onError: () => {
      Swal.fire("Error", "Failed to update trainer", "error");
    },
  });

  const onSubmit = (data) => {
    const payload = {
      ...data,
      skills: data.skills.map((s) => s.value),
      availableDays: data.availableDays.map((d) => d.value),
    };
    mutation.mutate(payload);
  };

  if (isLoading) return <div className="loading loading-lg mx-auto" />;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Update Trainer Info</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          defaultValue={trainer.fullName}
          {...register("fullName", { required: true })}
          placeholder="Full Name"
          className="input input-bordered w-full"
        />

        <input
          type="email"
          defaultValue={trainer.email}
          {...register("email")}
          readOnly
          className="input input-bordered w-full bg-gray-200"
        />

        <input
          type="text"
          defaultValue={trainer.photoURL}
          {...register("photoURL")}
          placeholder="Photo URL"
          className="input input-bordered w-full"
        />

        <input
          type="number"
          defaultValue={trainer.experience}
          {...register("experience")}
          placeholder="Years of Experience"
          className="input input-bordered w-full"
        />

        <Controller
          name="skills"
          control={control}
          defaultValue={
            trainer.skills?.map((s) => ({ value: s, label: s })) || []
          }
          render={({ field }) => (
            <Select
              {...field}
              isMulti
              options={skillsOptions}
              placeholder="Select Skills"
            />
          )}
        />

        <Controller
          name="availableDays"
          control={control}
          defaultValue={
            trainer.availableDays?.map((d) => ({ value: d, label: d })) || []
          }
          render={({ field }) => (
            <Select
              {...field}
              isMulti
              options={daysOptions}
              placeholder="Available Days"
            />
          )}
        />

        <input
          type="text"
          defaultValue={trainer.availableTime}
          {...register("availableTime")}
          placeholder="Available Time (e.g. 9AM - 12PM)"
          className="input input-bordered w-full"
        />

        <textarea
          defaultValue={trainer.extraInfo}
          {...register("extraInfo")}
          placeholder="Other Information"
          className="textarea textarea-bordered w-full"
        />

        <button type="submit" className="btn btn-primary w-full">
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateTrainer;
