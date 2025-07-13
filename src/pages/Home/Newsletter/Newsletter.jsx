import React, { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const Newsletter = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const axiosSecure = useAxiosSecure();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      return Swal.fire({
        icon: "warning",
        title: "Please fill in both fields!",
      });
    }

    try {
      const res = await axiosSecure.post("/newsletter", formData);

      if (res.data.id) {
        Swal.fire({
          icon: "success",
          title: "Subscribed!",
          text: "You’ve successfully joined our newsletter.",
          timer: 2000,
          showConfirmButton: false,
        });
        setFormData({ name: "", email: "" });
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: res.data.message,
        });
      }
    } catch (err) {
      console.log(err);
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: err.response?.data?.message || "Something went wrong!",
      });
    } finally {
      setFormData({ name: "", email: "" });
    }
  };

  return (
    <section className="bg-base-200 py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Subscribe to Our <span className="text-accent">Newsletter</span>
        </h2>
        <p className="text-gray-500 mb-8">
          Stay updated with the latest workouts, events, and fitness tips from
          FitNexus!
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="input input-bordered w-full sm:w-1/3"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="input input-bordered w-full sm:w-1/3"
            value={formData.email}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="btn bg-accent text-white sm:w-auto w-full"
          >
            Subscribe Now
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
