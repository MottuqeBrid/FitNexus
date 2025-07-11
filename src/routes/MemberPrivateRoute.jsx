import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";

const MemberPrivateRoute = ({ children }) => {
  const { role } = useUserRole();
  const navigate = useNavigate();
  if (role === "member") {
    return children;
  }
  return navigate("/unauthorized");
};

export default MemberPrivateRoute;
