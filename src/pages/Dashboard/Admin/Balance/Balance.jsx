import React, { useEffect, useState, useCallback } from "react";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import {
  FaCheckCircle,
  FaClock,
  FaDollarSign,
  FaChartLine,
  FaSync,
} from "react-icons/fa";

const Balance = () => {
  const [balances, setBalances] = useState({
    approved: 0,
    pending: 0,
    total: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const axiosSecure = useAxiosSecure();

  const fetchPayments = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }
        setError(null);

        const res = await axiosSecure.get("/payments");
        const data = res.data;

        // Calculate different balance types
        const approvedTotal = data
          .filter(
            (item) => item.status === "approved" || item.status === "completed"
          )
          .reduce((sum, item) => sum + Number(item.price || 0), 0);

        const pendingTotal = data
          .filter((item) => item.status === "pending")
          .reduce((sum, item) => sum + Number(item.price || 0), 0);

        const totalBalance = data.reduce(
          (sum, item) => sum + Number(item.price || 0),
          0
        );

        setBalances({
          approved: approvedTotal || 0,
          pending: pendingTotal || 0,
          total: totalBalance || 0,
        });
      } catch (err) {
        console.error("Error fetching payments:", err);
        setError("Failed to load balance data");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [axiosSecure]
  );

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const handleRefresh = () => {
    fetchPayments(true);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="mb-4 sm:mb-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Financial Dashboard
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Overview of your payment balances and transactions
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className={`btn btn-outline btn-sm sm:btn-md ${
            refreshing ? "loading" : ""
          }`}
        >
          {!refreshing && <FaSync className="mr-2" />}
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-4 sm:p-6 animate-pulse"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-lg"></div>
                <div className="w-12 sm:w-16 h-4 sm:h-6 bg-gray-200 rounded"></div>
              </div>
              <div className="w-20 sm:w-24 h-6 sm:h-8 bg-gray-200 rounded mb-2"></div>
              <div className="w-24 sm:w-32 h-3 sm:h-4 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <div className="text-red-600 text-lg font-medium mb-2">
            Error Loading Data
          </div>
          <p className="text-red-500">{error}</p>
          <button
            className="btn btn-error btn-sm mt-4"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          {/* Balance Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {/* Approved Balance */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 border-l-4 border-green-500 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center">
                  <div className="p-2 sm:p-3 bg-green-100 rounded-lg">
                    <FaCheckCircle className="text-green-600 text-lg sm:text-xl" />
                  </div>
                  <div className="ml-2 sm:ml-3">
                    <h3 className="text-xs sm:text-sm font-medium text-gray-600">
                      Approved Balance
                    </h3>
                    <p className="text-xs text-gray-500 hidden sm:block">
                      Completed payments
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-green-600 mb-1">
                ${balances.approved.toFixed(2)}
              </div>
              <div className="text-xs sm:text-sm text-gray-500">
                Available for withdrawal
              </div>
            </div>

            {/* Pending Balance */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 border-l-4 border-yellow-500 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center">
                  <div className="p-2 sm:p-3 bg-yellow-100 rounded-lg">
                    <FaClock className="text-yellow-600 text-lg sm:text-xl" />
                  </div>
                  <div className="ml-2 sm:ml-3">
                    <h3 className="text-xs sm:text-sm font-medium text-gray-600">
                      Pending Balance
                    </h3>
                    <p className="text-xs text-gray-500 hidden sm:block">
                      Awaiting approval
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600 mb-1">
                ${balances.pending.toFixed(2)}
              </div>
              <div className="text-xs sm:text-sm text-gray-500">
                Processing payments
              </div>
            </div>

            {/* Total Balance */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 border-l-4 border-blue-500 hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center">
                  <div className="p-2 sm:p-3 bg-blue-100 rounded-lg">
                    <FaDollarSign className="text-blue-600 text-lg sm:text-xl" />
                  </div>
                  <div className="ml-2 sm:ml-3">
                    <h3 className="text-xs sm:text-sm font-medium text-gray-600">
                      Total Balance
                    </h3>
                    <p className="text-xs text-gray-500 hidden sm:block">
                      All transactions
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">
                ${balances.total.toFixed(2)}
              </div>
              <div className="text-xs sm:text-sm text-gray-500">
                Total revenue generated
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="flex items-center mb-4 sm:mb-6">
              <FaChartLine className="text-gray-600 text-lg sm:text-xl mr-2 sm:mr-3" />
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                Balance Summary
              </h3>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                <div className="text-xs sm:text-sm text-gray-600 mb-1">
                  Approval Rate
                </div>
                <div className="text-base sm:text-lg font-semibold text-gray-800">
                  {balances.total > 0
                    ? ((balances.approved / balances.total) * 100).toFixed(1)
                    : 0}
                  %
                </div>
              </div>

              <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                <div className="text-xs sm:text-sm text-gray-600 mb-1">
                  Pending Rate
                </div>
                <div className="text-base sm:text-lg font-semibold text-gray-800">
                  {balances.total > 0
                    ? ((balances.pending / balances.total) * 100).toFixed(1)
                    : 0}
                  %
                </div>
              </div>

              <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                <div className="text-xs sm:text-sm text-gray-600 mb-1">
                  Available Funds
                </div>
                <div className="text-sm sm:text-lg font-semibold text-green-600">
                  ${balances.approved.toFixed(2)}
                </div>
              </div>

              <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                <div className="text-xs sm:text-sm text-gray-600 mb-1">
                  Processing
                </div>
                <div className="text-sm sm:text-lg font-semibold text-yellow-600">
                  ${balances.pending.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Balance;
