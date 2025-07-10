import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000", // your backend
  withCredentials: false, // do not use cookies
});

export default axiosInstance;
