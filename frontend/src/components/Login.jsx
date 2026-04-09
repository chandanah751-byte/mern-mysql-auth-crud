import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginUser(formData);
      const { token, user } = res.data;
      login(user, token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f13", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "'Sora', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600&display=swap" rel="stylesheet" />
      <div style={{ background: "#16161f", border: "0.5px solid #2a2a3a", borderRadius: "20px", padding: "2.5rem 2rem", width: "100%", maxWidth: "400px" }}>

        {/* Brand */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: "48px", height: "48px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", borderRadius: "14px", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "0.75rem" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h1 style={{ color: "#f1f0ff", fontSize: "22px", fontWeight: "600", margin: "0 0 4px" }}>Welcome back</h1>
          <p style={{ color: "#6b6b8a", fontSize: "13px", margin: "0" }}>Sign in to your account</p>
        </div>

        {/* Error */}
        {error && (
          <div style={{ background: "#2a1020", border: "0.5px solid #7f1d1d", borderRadius: "10px", padding: "10px 14px", color: "#f87171", fontSize: "13px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        {/* Email */}
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", color: "#9898b8", fontSize: "12px", fontWeight: "500", marginBottom: "6px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Email</label>
          <div style={{ position: "relative" }}>
            <svg style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#4a4a6a" }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="user@gmail.com"
              style={{ width: "100%", background: "#0f0f13", border: "0.5px solid #2a2a3a", borderRadius: "10px", padding: "11px 12px 11px 38px", color: "#e8e8ff", fontSize: "14px", fontFamily: "'Sora', sans-serif", outline: "none", boxSizing: "border-box" }}
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", color: "#9898b8", fontSize: "12px", fontWeight: "500", marginBottom: "6px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Password</label>
          <div style={{ position: "relative" }}>
            <svg style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#4a4a6a" }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              style={{ width: "100%", background: "#0f0f13", border: "0.5px solid #2a2a3a", borderRadius: "10px", padding: "11px 12px 11px 38px", color: "#e8e8ff", fontSize: "14px", fontFamily: "'Sora', sans-serif", outline: "none", boxSizing: "border-box" }}
            />
          </div>
        </div>

        {/* Remember me & Forgot */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              style={{ accentColor: "#7c3aed", width: "14px", height: "14px" }}
            />
            <span style={{ color: "#6b6b8a", fontSize: "13px" }}>Remember me</span>
          </label>
          <Link to="/forgot-password" style={{ color: "#a855f7", fontSize: "13px", textDecoration: "none" }}>
            Forgot password?
          </Link>
        </div>

        {/* Login Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{ width: "100%", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "10px", padding: "12px", color: "#fff", fontSize: "14px", fontWeight: "600", fontFamily: "'Sora', sans-serif", cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: loading ? 0.7 : 1, transition: "opacity 0.2s" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>
          </svg>
          {loading ? "Signing in..." : "Sign in"}
        </button>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "1.25rem 0" }}>
          <div style={{ flex: 1, height: "0.5px", background: "#2a2a3a" }}></div>
          <span style={{ color: "#3a3a5a", fontSize: "12px" }}>or</span>
          <div style={{ flex: 1, height: "0.5px", background: "#2a2a3a" }}></div>
        </div>

        {/* Register Link */}
        <p style={{ textAlign: "center", color: "#6b6b8a", fontSize: "13px", margin: 0 }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#a855f7", textDecoration: "none", fontWeight: "500" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;