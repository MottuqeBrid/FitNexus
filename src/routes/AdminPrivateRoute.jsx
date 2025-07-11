import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";

const AdminPrivateRoute = ({ children }) => {
  const { role } = useUserRole();
  const navigate = useNavigate();
  if (role === "admin") {
    return children;
  }
  return navigate("/unauthorized");
};

export default AdminPrivateRoute;
