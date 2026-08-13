import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("adminLoggedIn", "true");

      navigate("/admin-dashboard");
    } else {
      setError("Invalid admin username or password.");
    }
  };

  return (
    <div className="admin-login-page">

      <div className="admin-login-card">

        <div className="admin-logo">
          LM
        </div>

        <div className="admin-badge">
          🔐 Admin Access
        </div>

        <h1>Admin Login</h1>

        <p className="admin-subtitle">
          Login to manage customer loan applications.
        </p>

        {error && (
          <div className="admin-error">
            {error}
          </div>
        )}

        <form
          className="admin-form"
          onSubmit={handleLogin}
        >

          <div className="admin-form-group">
            <label>Admin Username</label>

            <input
              type="text"
              placeholder="Enter admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="admin-login-button"
          >
            Admin Login
          </button>

        </form>

        <button
          className="admin-back-button"
          onClick={() => navigate("/login")}
        >
          ← Back to User Login
        </button>

      </div>

    </div>
  );
}

export default AdminLogin;