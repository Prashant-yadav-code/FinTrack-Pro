import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 🔥 SUMMARY
export const getSummary = async (month) => {
  const res = await API.get(`/analytics/summary?month=${month}`);
  return res.data;
};

// 🔥 CATEGORY BREAKDOWN
export const getCategoryBreakdown = async (month) => {
  const res = await API.get(`/analytics/category-breakdown?month=${month}`);
  return res.data;
};