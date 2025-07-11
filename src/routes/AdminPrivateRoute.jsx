import { useNavigate } from "react-router";
import { useEffect } from "react";
import useUserRole from "../hooks/useUserRole";
import useAuth from "../hooks/useAuth";
import GymLoader from "../Loading/GymLoader";
import { LogIn } from "lucide-react";

const AdminPrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { role, loading: roleLoading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !roleLoading) {
      if (!user) {
        return navigate("/login");
      } else if (role && role !== "admin") {
        return navigate("/unauthorized");
      }
    }
  }, [user, role, loading, roleLoading, navigate]);

  // Show loading while checking authentication and role
  if (loading || roleLoading) {
    return <GymLoader />;
  }
  if (!user) {
    return <LogIn />;
  }

  return children;
};

export default AdminPrivateRoute;
