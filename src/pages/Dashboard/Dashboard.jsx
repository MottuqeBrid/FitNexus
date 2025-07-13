import { Outlet, useNavigate } from "react-router";
import GymLoader from "../../Loading/GymLoader";
import useUserRole from "../../hooks/useUserRole";
import Admin from "./Admin/Admin";
import Trainer from "./Trainer/Trainer";
import Member from "./Member/Member";
import useAuth from "../../hooks/useAuth";

const Dashboard = () => {
  const { role, loading } = useUserRole();
  const { user, loading: userLoading } = useAuth();
  const navigate = useNavigate();
  if (loading && userLoading) {
    return <GymLoader />;
  }
  if (!role || !user) {
    return navigate("/login");
  } else {
    return <Outlet />;
  }
};

export default Dashboard;
