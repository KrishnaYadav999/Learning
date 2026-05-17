import axios from "axios";

/* =====================================================
   🔹 AXIOS INSTANCE (PROXY + ENV SAFE)
===================================================== */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "", // 👈 important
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
    if (error.response?.status === 401) {
      console.error("❌ Unauthorized – Token expired");

      // 🔥 Optional: auto logout
      // localStorage.removeItem("token");
      // window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

/* =====================================================
   🔹 APIs
===================================================== */

// ✅ GET /api/products/generate-code
export const generateProductCode = () => {
  return api.get("/api/products/generate-code");
};

// ✅ POST /api/products/add
export const addProduct = (formData) => {
  return api.post("/api/products/add", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// ✅ DELETE /api/products/delete/:id
export const deleteProductById = (id) => {
  return api.delete(`/api/products/delete/${id}`);
};

export default api;