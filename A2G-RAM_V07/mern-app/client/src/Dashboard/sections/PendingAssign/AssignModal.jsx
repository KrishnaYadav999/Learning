import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiX } from "react-icons/fi";
import toast from "react-hot-toast";

/* =====================================================
   🔹 AXIOS INSTANCE (PROXY SAFE)
===================================================== */
const api = axios.create({
  baseURL: "/api", // ✅ IMPORTANT: no localhost
});

// Attach token automatically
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

// Handle errors globally
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      toast.error("Session expired. Please login again.");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

/* =====================================================
   🔹 ASSIGN MODAL
===================================================== */
const AssignModal = ({ row, onClose, onAssigned }) => {
  const [delegateType, setDelegateType] = useState("within");
  const [email, setEmail] = useState("");
  const [userExists, setUserExists] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    password: "",
  });

  /* ===============================
     CHECK EMAIL EXISTS (DEBOUNCE)
  =============================== */
  useEffect(() => {
    if (!email) {
      setUserExists(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await api.get("/assign/check-email", {
          params: { email },
        });

        setUserExists(res?.data?.exists ?? null);
      } catch (err) {
        console.error("Email check failed:", err);
        setUserExists(null);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [email]);

  /* ===============================
     VALIDATION
  =============================== */
  const isAssignDisabled =
    loading ||
    !email ||
    (userExists === false &&
      (!form.fullName || !form.password || form.password.length < 6));

  /* ===============================
     ASSIGN HANDLER
  =============================== */
  const handleAssign = async () => {
    try {
      setLoading(true);

      const payload = {
        email,
        delegateType,
        productId: row?.productId,
        componentCode: row?.componentCode,
      };

      // New user fields
      if (userExists === false) {
        payload.fullName = form.fullName;
        payload.phone = form.phone;
        payload.password = form.password;
      }

      const res = await api.post("/assign/assign", payload);

      toast.success(res?.data?.message || "Assigned successfully");

      if (onAssigned && res?.data?.assignment?._id) {
        onAssigned(res.data.assignment._id);
      }

      onClose();
    } catch (error) {
      console.error("❌ Assignment failed:", error);
      toast.error(
        error?.response?.data?.message || "Assignment failed"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[460px] rounded-xl shadow-xl relative">

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-green-700">
            Assign Assessment
          </h2>
          <button onClick={onClose}>
            <FiX size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="px-6 py-5 space-y-4">

          {/* Delegate Type */}
          <div>
            <label className="text-sm font-medium block mb-2">
              Delegate Type
            </label>

            <div className="flex gap-6">
              {["within", "outside"].map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={delegateType === type}
                    onChange={() => setDelegateType(type)}
                    className="accent-green-600"
                  />
                  <span className="text-sm capitalize">{type} Org</span>
                </label>
              ))}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium">Email ID</label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-500"
            />

            {userExists === true && (
              <p className="text-green-600 text-xs mt-1">
                ✔ User exists – assignment will be sent
              </p>
            )}
            {userExists === false && (
              <p className="text-orange-600 text-xs mt-1">
                ❌ New user – details required
              </p>
            )}
          </div>

          {/* New User Fields */}
          {userExists === false && (
            <div className="space-y-2">
              <input
                placeholder="Full Name *"
                className="w-full border px-3 py-2 rounded-lg"
                value={form.fullName}
                onChange={(e) =>
                  setForm({ ...form, fullName: e.target.value })
                }
              />

              <input
                placeholder="Phone"
                className="w-full border px-3 py-2 rounded-lg"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
              />

              <input
                type="password"
                placeholder="Password (min 6 chars) *"
                className="w-full border px-3 py-2 rounded-lg"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t">
          <button
            onClick={onClose}
            className="border px-4 py-2 rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleAssign}
            disabled={isAssignDisabled}
            className="bg-green-600 text-white px-5 py-2 rounded-lg disabled:opacity-50 hover:bg-green-700"
          >
            {loading ? "Assigning..." : "Assign"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default AssignModal;