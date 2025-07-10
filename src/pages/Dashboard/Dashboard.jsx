import { useNavigate } from "react-router";
import GymLoader from "../../Loading/GymLoader";
import useUserRole from "../../hooks/useUserRole";

const Dashboard = () => {
  const { role, loading } = useUserRole();
  const navigate = useNavigate();
  if (loading) {
    return <GymLoader />;
  }
  if (!role) {
    return navigate("/login");
  } else if (role === "admin") {
    return navigate("/dashboard/admin");
  } else if (role === "trainer") {
    return navigate("/dashboard/trainer");
  } else if (role === "member") {
    return navigate("/dashboard/member");
  }
};

export default Dashboard;
