import { Outlet, useNavigate } from "react-router";
import useUserRole from "../../hooks/useUserRole";

const DefaultDashboard = () => {
  const navigate = useNavigate();
  const { role, loading } = useUserRole();
  if (loading) {
    return <div>Loading...</div>;
  }
  if (!role) {
    return navigate("/login");
  }
  return <Outlet />;
};

export default DefaultDashboard;
