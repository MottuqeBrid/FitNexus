import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";
import { useEffect } from "react";

const TrainerPrivateRoute = ({ children }) => {
  const { role } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (role !== "trainer") {
      return navigate("/unauthorized");
    }
  }, [role, navigate]);

  return children;
};

export default TrainerPrivateRoute;
