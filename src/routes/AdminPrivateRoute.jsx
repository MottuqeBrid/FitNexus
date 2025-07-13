import { useEffect } from "react";
import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";

const AdminPrivateRoute = ({ children }) => {
  const { role, loading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && role !== "admin") {
      navigate("/unauthorized", { replace: true });
    }
  }, [role, loading, navigate]);

  if (loading || role !== "admin") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return children;
};

export default AdminPrivateRoute;
