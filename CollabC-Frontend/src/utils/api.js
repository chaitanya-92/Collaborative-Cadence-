import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5173", // <-- your local dev URL
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,  
  (error) => {
    if (error.response?.status === 401) {
      alert("Unauthorized, redirecting...");
      
    }
    return Promise.reject(error);
  }
);

export default api;
