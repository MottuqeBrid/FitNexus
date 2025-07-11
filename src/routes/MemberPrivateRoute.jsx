import { useNavigate } from "react-router";
import useUserRole from "../hooks/useUserRole";
import { useEffect } from "react";

const MemberPrivateRoute = ({ children }) => {
  const { role, loading: roleLoading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!roleLoading && role !== "member") {
      return navigate("/unauthorized");
    }
  }, [role, roleLoading, navigate]);

  return children;
};

export default MemberPrivateRoute;
