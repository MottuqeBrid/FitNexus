import { useEffect } from "react";
import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";

const AdminPrivateRoute = ({ children }) => {
  const { role, isLoading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && role !== "admin") {
      navigate("/unauthorized", { replace: true });
    }
  }, [role, isLoading, navigate]);

  if (isLoading || role !== "admin") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return children;
};

export default AdminPrivateRoute;
