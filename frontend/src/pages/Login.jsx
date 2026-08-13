import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8081/api/users/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      if (!response.ok) {
        setError(
          typeof data === "string"
            ? data
            : "Invalid email or password"
        );

        return;
      }

      console.log("Login successful:", data);

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      // Go to Dashboard
      navigate("/dashboard");

    } catch (error) {
      console.error("Login error:", error);

      setError(
        "Unable to connect to server. Please make sure Spring Boot is running on port 8081."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
      <div className="auth-left">

        <div className="logo-box">
          LM
        </div>

        <h1>Loan Management System</h1>

        <p className="left-description">
          Manage your loans, track applications and stay
          financially organized from one secure platform.
        </p>

        <div className="features">

          <div className="feature">
            <span>✓</span>
            <p>Easy Loan Application</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Track Loan Status</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Secure & Reliable</p>
          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">

        <div className="login-card">

          <h2>Welcome Back</h2>

          <p className="subtitle">
            Sign in to continue to your account
          </p>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="form-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
              />

            </div>

            {/* PASSWORD */}
            <div className="form-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  required
                />

                <button
                  type="button"
                  className="show-btn"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* ERROR */}
            {error && (
              <p className="error-message">
                {error}
              </p>
            )}

            {/* OPTIONS */}
            <div className="login-options">

              <label className="remember">

                <input type="checkbox" />

                <span>
                  Remember me
                </span>

              </label>

              <a href="#">
                Forgot Password?
              </a>

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>

          </form>

          {/* REGISTER */}
          <p className="register-text">

            Don't have an account?

            {" "}

            <Link to="/register">
              Create Account
            </Link>

          </p>

          {/* SECURITY */}
          <p className="security">
            🔒 Your information is protected and secure
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;