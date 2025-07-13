import { useNavigate } from "react-router";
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
  if (role === "admin") {
    return navigate("/dashboard/newsletter-subscribers");
  }
  if (role === "trainer") {
    return navigate("/dashboard/manage-slots");
  }
  if (role === "member") {
    return navigate("/dashboard/activity-log");
  }
};

export default DefaultDashboard;
