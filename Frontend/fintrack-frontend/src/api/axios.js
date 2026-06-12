import axios from "axios";

// ✅ Create reusable axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// ======================================================
// ✅ REQUEST INTERCEPTOR
// Automatically attach JWT token
// ======================================================

API.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  // ✅ Attach token if valid
  if (
    token &&
    token !== "undefined" &&
    token !== "null"
  ) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ======================================================
// ✅ RESPONSE INTERCEPTOR
// Auto logout if token expired
// ======================================================

API.interceptors.response.use(

  // ✅ If request successful
  (response) => response,

  // ❌ If request fails
  (error) => {

    // ✅ Check for Unauthorized error
    if (error.response?.status === 401) {

      // ✅ Remove invalid token
      localStorage.removeItem("token");

      // ✅ Redirect to login page
      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default API;