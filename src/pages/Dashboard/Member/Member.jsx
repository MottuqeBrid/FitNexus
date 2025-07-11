import { Outlet } from "react-router";
import useAuth from "../../../hooks/useAuth";

const Member = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome {user.displayName}</h1>
      <Outlet />
    </div>
  );
};

export default Member;
