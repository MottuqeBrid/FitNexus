import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const location = useLocation();

  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  const amount = location?.state?.price || 100;
  const amountInCents = amount * 100;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError("");

    const card = elements.getElement(CardElement);

    if (!card) {
      setProcessing(false);
      return;
    }

    try {
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (error) {
        setError(error.message);
        setProcessing(false);
        return;
      }

      console.log("payment method", paymentMethod);

      const res = await axiosSecure.post("/payments/stripe", {
        amountInCents,
        email: user.email,
        trainerId: location.state?.trainerId,
      });
      const clientSecret = res.data.clientSecret;

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: user?.displayName,
            email: user?.email,
          },
        },
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else {
        if (result.paymentIntent.status === "succeeded") {
          console.log("Payment succeeded!");
          const transactionId = result.paymentIntent.id;

          const paymentData = {
            ...location.state,
            transactionId: transactionId,
            paymentMethod: result.paymentIntent.payment_method_types,
          };

          const paymentRes = await axiosSecure.post(
            "/payments/history",
            paymentData
          );
          if (paymentRes.data.insertedId) {
            // Show SweetAlert with transaction ID
            await Swal.fire({
              icon: "success",
              title: "Payment Successful!",
              html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
              confirmButtonText: "Go to Dashboard",
            });

            // Redirect to dashboard
            navigate("/dashboard");
          }
        }
        setProcessing(false);
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError("Payment failed. Please try again.");
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          Complete Payment
        </h2>
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-lg font-semibold">
            Amount to Pay: <span className="text-primary">${amount}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="p-4 border border-gray-300 rounded-lg bg-white">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Card Information
            </label>
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: "16px",
                    color: "#424770",
                    "::placeholder": {
                      color: "#aab7c4",
                    },
                    // padding: "12px",
                  },
                  invalid: {
                    color: "#9e2146",
                  },
                },
                hidePostalCode: false,
              }}
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full btn btn-primary"
            disabled={!stripe || processing}
          >
            {processing ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Processing...
              </>
            ) : (
              `Pay $${amount}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;
