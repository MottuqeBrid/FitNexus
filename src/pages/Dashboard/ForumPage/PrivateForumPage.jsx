import { useEffect } from "react";
import useUserRole from "../../../hooks/useUserRole";
import { useNavigate } from "react-router";
import Loading from "../../../Loading/Loading";

const PrivateForumPage = ({ children }) => {
  const { role, loading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && role !== "admin" && role !== "trainer") {
      navigate("/unauthorized", { replace: true });
    }
  }, [role, loading, navigate]);

  if (loading) {
    return <Loading />;
  }

  if (role !== "admin" && role !== "trainer") {
    return <Loading />;
  }

  return children;
};

export default PrivateForumPage;
