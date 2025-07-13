import React, { useEffect } from "react";
import useUserRole from "../../../hooks/useUserRole";
import { useNavigate } from "react-router";

const PrivateForumPage = ({ children }) => {
  const { role, loading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && (role !== "admin" || role !== "trainer")) {
      navigate("/unauthorized", { replace: true });
    }
  }, [role, loading, navigate]);

  if (loading || (role !== "admin" && role !== "trainer")) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return children;
};

export default PrivateForumPage;
