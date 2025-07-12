import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { motion as Motion } from "framer-motion";
import Swal from "sweetalert2";
import {
  FaCreditCard,
  FaLock,
  FaCheckCircle,
  FaDumbbell,
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaDollarSign,
  FaArrowLeft,
} from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loading from "../../Loading/Loading";

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PaymentForm = ({ bookingData }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMutation = useMutation({
    mutationFn: async (paymentData) => {
      const res = await axiosSecure.post(
        "/payments/create-payment-intent",
        paymentData
      );
      return res.data;
    },
    onSuccess: async (data) => {
      try {
        const { client_secret } = data;

        const result = await stripe.confirmCardPayment(client_secret, {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: {
              name: user?.displayName || "Anonymous",
              email: user?.email,
            },
          },
        });

        if (result.error) {
          throw new Error(result.error.message);
        }

        // Save booking information
        await axiosSecure.post("/bookings", {
          ...bookingData,
          paymentId: result.paymentIntent.id,
          userEmail: user.email,
          userName: user.displayName,
          paymentStatus: "completed",
          bookingDate: new Date().toISOString(),
        });

        Swal.fire({
          icon: "success",
          title: "Payment Successful!",
          text: "Your class has been booked successfully.",
          confirmButtonText: "View My Bookings",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/dashboard/booked-trainer");
          } else {
            navigate("/classes");
          }
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Payment Failed",
          text:
            error.message || "Something went wrong during payment processing.",
        });
      } finally {
        setIsProcessing(false);
      }
    },
    onError: (error) => {
      setIsProcessing(false);
      Swal.fire({
        icon: "error",
        title: "Payment Error",
        text: error.response?.data?.message || "Failed to process payment.",
      });
    },
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const card = elements.getElement(CardElement);
    if (card == null) {
      return;
    }

    setIsProcessing(true);

    paymentMutation.mutate({
      amount: bookingData.price * 100, // Convert to cents
      currency: "usd",
      classId: bookingData.classId,
      className: bookingData.className,
      packageType: bookingData.packageType,
      userEmail: user.email,
    });
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: "16px",
        color: "#424770",
        "::placeholder": {
          color: "#aab7c4",
        },
        backgroundColor: "#ffffff",
        padding: "12px",
      },
      invalid: {
        color: "#9e2146",
      },
    },
    hidePostalCode: false,
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Payment Method */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body">
          <h3 className="card-title flex items-center gap-2 mb-4">
            <FaCreditCard className="text-primary" />
            Payment Information
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Card Details
              </label>
              <div className="border border-gray-300 rounded-lg p-4 bg-white">
                <CardElement options={cardElementOptions} />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaLock className="text-green-500" />
              <span>Your payment information is secure and encrypted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!stripe || isProcessing || paymentMutation.isPending}
        className="btn btn-primary w-full btn-lg flex items-center justify-center gap-2"
      >
        {isProcessing || paymentMutation.isPending ? (
          <>
            <span className="loading loading-spinner loading-sm"></span>
            Processing Payment...
          </>
        ) : (
          <>
            <FaLock />
            Pay ${bookingData.price} Securely
          </>
        )}
      </button>

      <div className="text-center text-sm text-gray-600">
        <p>
          By completing this purchase, you agree to our terms and conditions.
        </p>
      </div>
    </form>
  );
};

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const bookingData = location.state;

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!bookingData) {
      navigate("/classes");
      return;
    }
  }, [user, bookingData, navigate]);

  if (!user || !bookingData) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-base-100 py-8">
      <div className="container mx-auto px-6">
        {/* Header */}
        <Motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="btn btn-ghost mb-4 flex items-center gap-2 mx-auto"
          >
            <FaArrowLeft />
            Back to Class Details
          </button>

          <h1 className="text-4xl font-bold flex items-center justify-center gap-3 mb-4">
            <FaDumbbell className="text-primary" />
            Complete Your Booking
            <FaDumbbell className="text-primary" />
          </h1>
          <p className="text-gray-600">
            You're just one step away from starting your fitness journey!
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Booking Summary */}
          <Motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Class Information */}
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body">
                <h2 className="card-title flex items-center gap-2 mb-4">
                  <FaDumbbell className="text-primary" />
                  Booking Summary
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Class:</span>
                    <span className="text-right">{bookingData.className}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-medium">Package:</span>
                    <span className="text-right">
                      {bookingData.packageName}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-medium">Trainer:</span>
                    <span className="text-right">
                      {bookingData.trainerName}
                    </span>
                  </div>

                  <div className="divider"></div>

                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total Amount:</span>
                    <span className="text-primary">${bookingData.price}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* User Information */}
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body">
                <h3 className="card-title flex items-center gap-2 mb-4">
                  <FaUser className="text-primary" />
                  Your Information
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <FaUser className="text-gray-500" />
                    <div>
                      <p className="font-medium">Name</p>
                      <p className="text-gray-600">
                        {user.displayName || "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaEnvelope className="text-gray-500" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="text-gray-500" />
                    <div>
                      <p className="font-medium">Booking Date</p>
                      <p className="text-gray-600">
                        {new Date().toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="card bg-success bg-opacity-10 border border-success border-opacity-20">
              <div className="card-body">
                <h3 className="card-title text-success mb-4">
                  <FaCheckCircle />
                  What You Get
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <FaCheckCircle className="text-success text-xs" />
                    Access to high-quality fitness classes
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheckCircle className="text-success text-xs" />
                    Professional trainer guidance
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheckCircle className="text-success text-xs" />
                    Flexible scheduling options
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheckCircle className="text-success text-xs" />
                    Progress tracking and support
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheckCircle className="text-success text-xs" />
                    7-day money-back guarantee
                  </li>
                </ul>
              </div>
            </div>
          </Motion.div>

          {/* Payment Form */}
          <Motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Elements stripe={stripePromise}>
              <PaymentForm bookingData={bookingData} />
            </Elements>
          </Motion.div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
