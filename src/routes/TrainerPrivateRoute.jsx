import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";

const TrainerPrivateRoute = ({ children }) => {
  const { role } = useUserRole();
  const navigate = useNavigate();
  if (role === "trainer") {
    return children;
  }
  return navigate("/unauthorized");
};

export default TrainerPrivateRoute;
