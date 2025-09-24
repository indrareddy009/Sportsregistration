// src/services/api.js
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8082/api";

const api = axios.create({
  baseURL: API_URL,
});

// attach token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export default api;

export const registerUser = (userData) =>
  api.post("/auth/register", userData);

export const loginUser = async (credentials) => {
  // credentials should be: { username, password }
  const res = await api.post("/auth/login", credentials);
  // backend returns { token: "...", username: "..." } (see backend change below)
  const token = res?.data?.token;
  if (token) {
    localStorage.setItem("token", token);
  } else {
    // fallback: store user object
    localStorage.setItem("user", JSON.stringify(res.data));
  }
  return res.data;
};

export const fetchAdminDashboard = () => api.get("/admin/dashboard");

// Admin authentication
export const loginAdmin = async (adminData) => {
  // adminData should be: { name, password }
  const res = await api.post("/admin/login", adminData);
  // backend returns { success, message, token, admin }
  const token = res?.data?.token;
  if (token) {
    localStorage.setItem("adminToken", token);
    localStorage.setItem("adminData", JSON.stringify(res.data.admin));
  }
  return res.data;
};

// Create admin (for initial setup)
export const createAdmin = async (adminData) => {
  const res = await api.post("/admin/create", adminData);
  return res.data;
};
