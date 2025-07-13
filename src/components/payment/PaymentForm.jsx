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
  const [isProcessing, setIsProcessing] = useState(false);
  console.log(location.state);

  // Get payment amount and service details from location state
  const amount = location?.state?.price || 0;
  const serviceType = location?.state?.serviceType || "Fitness Service";
  const serviceId = location?.state?.serviceId || null;
  const amountInCents = amount * 100;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate Stripe initialization
    if (!stripe || !elements) {
      setError("Payment system is not ready. Please refresh the page.");
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setError("Please enter your card details.");
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      // Step 1: Create payment method and validate card
      const { error: cardError } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (cardError) {
        throw new Error(cardError.message);
      }

      // Step 2: Create payment intent
      const paymentIntentResponse = await axiosSecure.post("/payments/stripe", {
        amountInCents,
      });

      const { clientSecret } = paymentIntentResponse.data;

      // Step 3: Confirm payment
      const { error: confirmError, paymentIntent } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: {
              name: user?.displayName || "Anonymous",
              email: user?.email || "",
            },
          },
        });

      if (confirmError) {
        throw new Error(confirmError.message);
      }

      // Step 4: Handle successful payment
      if (paymentIntent.status === "succeeded") {
        const transactionId = paymentIntent.id;

        // Save payment data to database
        const paymentData = {
          ...location.state,
          email: user.email,
          amount,
          transactionId,
          paymentMethod: paymentIntent.payment_method_types,
          timestamp: new Date().toISOString(),
          serviceType: serviceType,
          serviceId: serviceId,
          customerName: user?.displayName || "Anonymous",
        };

        const paymentResponse = await axiosSecure.post(
          "/payments/history",
          paymentData
        );

        if (paymentResponse.data.insertedId) {
          // Show success message
          const result = await Swal.fire({
            icon: "success",
            title: "Payment Successful!",
            html: `
              <div class="space-y-2">
                <p><strong>Amount Paid:</strong> $${amount}</p>
                <p><strong>Transaction ID:</strong></p>
                <code class="bg-gray-100 p-2 rounded text-sm">${transactionId}</code>
              </div>
            `,
            confirmButtonText: "Go to Dashboard",
            showCancelButton: true,
            cancelButtonText: "Stay Here",
          });

          // Navigate if user chooses to
          if (result.isConfirmed) {
            navigate("/dashboard");
          }
        } else {
          throw new Error(
            "Failed to save payment record. Please contact support."
          );
        }
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred during payment.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Secure Payment
          </h2>
          <p className="text-gray-600">
            Complete your payment securely with Stripe
          </p>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Payment Summary
          </h3>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Service:</span>
            <span className="font-medium">{serviceType}</span>
          </div>
          {/* <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Service ID:</span>
            <span className="font-medium">{serviceId || "N/A"}</span>
          </div> */}
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Customer:</span>
            <span className="font-medium">{user?.displayName || "Guest"}</span>
          </div>
          <div className="flex justify-between items-center py-3 text-lg font-bold">
            <span>Total Amount:</span>
            <span className="text-green-600">${amount}</span>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Card Element */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Details
              </label>
              <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#424770",
                        "::placeholder": {
                          color: "#aab7c4",
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg
                      className="h-5 w-5 text-red-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!stripe || isProcessing}
              className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
                !stripe || isProcessing
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transform hover:scale-105"
              }`}
            >
              {isProcessing ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing Payment...
                </div>
              ) : (
                `Pay $${amount} Securely`
              )}
            </button>

            {/* Security Notice */}
            <div className="text-center">
              <p className="text-xs text-gray-500">
                🔒 Your payment information is encrypted and secure
              </p>
            </div>
          </form>
        </div>

        {/* Powered by Stripe */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Powered by <span className="font-semibold">Stripe</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
