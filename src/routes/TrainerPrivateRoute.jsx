import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";
import { useEffect } from "react";

const TrainerPrivateRoute = ({ children }) => {
  const { role, loading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) {
      return;
    }
    if (!loading && role !== "trainer") {
      return navigate("/unauthorized");
    }
  }, [role, navigate, loading]);

  return children;
};

export default TrainerPrivateRoute;
