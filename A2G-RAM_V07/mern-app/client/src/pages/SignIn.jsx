import React, { useState } from "react";
import { useNavigate , Link } from "react-router-dom";

const API = "http://localhost:5000/api";

export default function SignIn() {
  const navigate = useNavigate();

  const [showForgot, setShowForgot] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ================= LOGIN ================= */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      // ✅ SAVE TOKEN
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      // ✅ REDIRECT
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FORGOT PASSWORD ================= */
  const handleForgotPassword = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send email");

      setEmailSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* PAGE TITLE */}
      <div className="text-center pt-12 pb-10">
        <h1 className="text-4xl font-bold text-green-800">
          Access Your Account
        </h1>
      </div>

      {/* MAIN SECTION */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* LEFT CARD */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* TOP HIGHLIGHT BOX */}
          <div className="border border-green-300 bg-green-50 rounded-xl p-6 mb-8">
            <div className="flex gap-4 items-start">
              {/* SETTINGS ICON */}
              <div className="flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-green-600"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
                  />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>

              {/* TEXT */}
              <div>
                <h2 className="font-semibold text-green-800 text-lg mb-2">
                  Complimentary Assessment: One Packaging Configuration
                </h2>

                <p className="text-sm text-gray-700 leading-relaxed">
                  Begin using the tool with a complimentary assessment of one
                  packaging configuration. Evaluate recyclability in accordance
                  with
                  <strong> RAM v1.1</strong>, aligned with current UK Packaging
                  EPR requirements.
                </p>

                <p className="text-sm font-semibold text-green-700 mt-3">
                  No payment or subscription is required for the first
                  assessment.
                </p>
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <p className="text-gray-700 mb-5">
            The tool provides a structured, regulation-based workflow to help
            you:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-sm">
            {[
              "Assess each component",
              "Generate RAG rating",
              "Download PCS-ready report",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-green-600 flex-shrink-0"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.801 10A10 10 0 1 1 17 3.335"
                  />
                  <path d="m9 11 3 3L22 4" />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* RECEIVE SECTION */}
          <h3 className="font-semibold text-lg mb-4 border-b pb-2">
            What You Receive in the Package:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-800 mt-4">
            {[
              "First Complimentary Assessment",
              "Do it yourself or delegate to colleagues or partners",
              "Information on UK pEPR Framework",
              "Interpretation of RAM v1.1 by A2G experts",
              "Your EPR fee auto-calculated",
              "Stay updated with our community",
            ].map((item) => (
              <div key={item} className="flex gap-2 items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-green-500 mt-1 flex-shrink-0"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT LOGIN CARD */}
        <div className="bg-green-800 rounded-2xl shadow-2xl p-10 text-white">
          <h2 className="text-2xl font-bold mb-2">→ Sign In</h2>

          <p className="text-green-100 mb-6">
            Enter your credentials to access your account.
          </p>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm mb-2">Email Address</label>
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              />
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => {
                  setShowForgot(true);
                  setEmailSent(false);
                  setError("");
                }}
                className="text-sm underline text-green-200 hover:text-white"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-green-800 font-semibold py-3 rounded-lg hover:bg-green-100 transition"
            >
              {loading ? "Signing in..." : "Sign In to Account →"}
            </button>
          </form>

          <p className="text-center text-sm mt-6 text-green-100">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="underline font-semibold cursor-pointer hover:text-white transition"
            >
              Register now
            </Link>
          </p>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* TITLE */}
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-14">
            How It Works: 3 Simple Steps
          </h2>

          {/* STEPS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* STEP 1 */}
            <div className="relative bg-white rounded-2xl shadow-lg px-8 pt-14 pb-10 text-center">
              {/* TOP LINE */}
              <div className="absolute top-0 left-0 w-full h-1 bg-green-600 rounded-t-2xl" />

              {/* NUMBER */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
                1
              </div>

              {/* ICON */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-8 h-8 text-green-600 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
                <path d="M12 22V12" />
                <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
                <path d="m7.5 4.27 9 5.15" />
              </svg>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Define Your Product and Packaging
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Enter key details on format, materials, attachments (closures,
                labels), and separability in accordance with RAM v1.1. This
                builds a complete and accurate configuration.
              </p>
            </div>

            {/* STEP 2 */}
            <div className="relative bg-white rounded-2xl shadow-lg px-8 pt-14 pb-10 text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-green-600 rounded-t-2xl" />
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
                2
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-8 h-8 text-green-600 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Collaborate and Input Component-Level Data
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Assign data collection responsibilities to internal team members
                or external suppliers, supporting an accurate, distributed
                workflow for gathering material-level inputs across multiple
                SKUs.
              </p>
            </div>

            {/* STEP 3 */}
            <div className="relative bg-white rounded-2xl shadow-lg px-8 pt-14 pb-10 text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-green-600 rounded-t-2xl" />
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
                3
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-8 h-8 text-green-600 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M10 9H8" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
              </svg>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Complete Assessment and Generate Reports
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                The system conducts a component-wise recyclability evaluation,
                assigns a RAG status based on RAM v1.1 logic, and generates a
                structured report for internal review and PCS submissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FORGOT PASSWORD MODAL ================= */}
      {showForgot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">
            {/* CLOSE ICON */}
            <button
              onClick={() => setShowForgot(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 transition"
            >
              ✕
            </button>

            {!emailSent ? (
              <>
                {/* TITLE */}
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Reset your password
                </h2>

                {/* SUBTITLE */}
                <p className="text-sm text-gray-600 mb-6">
                  Enter your email address and we&apos;ll send you a password
                  reset link.
                </p>

                {/* LABEL */}
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email address
                </label>

                {/* INPUT */}
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300
                       placeholder-gray-400 focus:outline-none
                       focus:ring-2 focus:ring-green-600 focus:border-green-600
                       mb-6"
                />

                {/* BUTTON */}
                <button
                  onClick={handleForgotPassword}
                  disabled={loading}
                  className="w-full bg-green-700 hover:bg-green-800
                       text-white font-semibold py-3 rounded-xl
                       transition disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send reset link"}
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-semibold text-green-700 mb-2">
                  Email sent
                </h2>

                <p className="text-sm text-gray-600 mb-6">
                  If this email exists, you’ll receive a reset link shortly.
                </p>

                <button
                  onClick={() => setShowForgot(false)}
                  className="w-full bg-green-700 hover:bg-green-800
                       text-white font-semibold py-3 rounded-xl transition"
                >
                  Back to Sign in
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
