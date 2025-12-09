import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "/api", // больше ничего не нужно
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers["Authorization"] = token;
  return config;
});

export default axiosInstance;
