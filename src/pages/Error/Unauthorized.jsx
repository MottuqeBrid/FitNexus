import { FaLock } from "react-icons/fa";
import { Link } from "react-router";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-200 px-4 text-center">
      <div className="bg-white dark:bg-base-100 p-8 rounded-lg shadow-lg max-w-md w-full">
        <FaLock className="text-6xl text-error mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2 text-error">Access Denied</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          You do not have permission to view this page. Please log in with a
          valid role or go back.
        </p>

        <div className="flex justify-center gap-4">
          <Link to="/" className="btn btn-sm btn-primary">
            Go Home
          </Link>
          <Link to="/login" className="btn btn-sm btn-outline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
