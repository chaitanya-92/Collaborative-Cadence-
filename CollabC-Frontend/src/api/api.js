import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // your backend base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: add interceptors (good for auth, logging, retry)
api.interceptors.request.use(
  (config) => {
    // e.g., attach token if you use auth
    // const token = localStorage.getItem('token');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
