import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const useUserRole = () => {
  const { user, loading } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const { data: role = "member", isLoading } = useQuery({
    enabled: !!user?.email && !loading,
    queryKey: ["user-role", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/role/${user.email}`);
      return res?.data?.role;
    },
  });

  return {
    role,
    loading: loading || isLoading,
  };
};

export default useUserRole;
