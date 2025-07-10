import { useEffect } from "react";
import axiosInstance from "../services/axiosInstance";
import { useNavigate } from "react-router";

const useAxiosSecure = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("fitnexus-token");

    // Add Authorization header to every request
    axiosInstance.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Optionally handle unauthorized responses globally
    axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error.response &&
          (error.response.status === 401 || error.response.status === 403)
        ) {
          localStorage.removeItem("fitnexus-token");
          navigate("/login");
        }
        return Promise.reject(error);
      }
    );
  }, [navigate]);

  return axiosInstance;
};

export default useAxiosSecure;
