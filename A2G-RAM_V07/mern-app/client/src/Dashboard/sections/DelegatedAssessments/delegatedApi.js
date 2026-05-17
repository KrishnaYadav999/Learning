import axios from "axios";
import toast from "react-hot-toast";

/* =====================================================
   🔹 AXIOS INSTANCE (PROXY + ENV SAFE)
===================================================== */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "/api", // 👈 important
});

/* =====================================================
   🔹 REQUEST INTERCEPTOR (TOKEN AUTO ATTACHED)
===================================================== */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =====================================================
   🔹 RESPONSE INTERCEPTOR (ERROR HANDLING)
===================================================== */
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      toast.error("Session expired. Please login again.");

      localStorage.removeItem("token");

      // 🔥 safer redirect (avoid loop)
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    } else if (status === 500) {
      toast.error("Server error. Please try again.");
    } else if (!status) {
      toast.error("Network error. Check your connection.");
    }

    return Promise.reject(error);
  }
);

/* =====================================================
   🔹 APIs
===================================================== */

// ✅ GET /api/assign/delegated
export const getDelegatedAssessments = () =>
  api.get("/assign/delegated");

export default api;