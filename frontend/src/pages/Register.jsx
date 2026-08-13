import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // Register user
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");

    // Password validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8081/api/users/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data);
      }

      console.log("User registered successfully:", data);

      // Registration successful
      alert("Account created successfully!");

      // Go to login page
      navigate("/login");

    } catch (error) {
      console.error("Registration error:", error);

      setError(
        error.message ||
        "Unable to create account. Please make sure the backend is running."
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

        <h1>Create Your Account</h1>

        <p className="left-description">
          Join our Loan Management System and manage your loan
          applications securely and easily.
        </p>

        <div className="features">

          <div className="feature">
            <span>✓</span>
            <p>Easy Loan Application</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Track Your Loan Status</p>
          </div>

          <div className="feature">
            <span>✓</span>
            <p>Secure Account</p>
          </div>

        </div>

      </div>


      {/* RIGHT SIDE */}
      <div className="auth-right">

        <div className="register-card">

          <h2>Create Account</h2>

          <p className="subtitle">
            Enter your details to get started
          </p>


          <form onSubmit={handleRegister}>

            {/* FULL NAME */}
            <div className="form-group">

              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

            </div>


            {/* EMAIL */}
            <div className="form-group">

              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>


            {/* PHONE */}
            <div className="form-group">

              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

            </div>


            {/* PASSWORD */}
            <div className="form-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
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


            {/* CONFIRM PASSWORD */}
            <div className="form-group">

              <label>Confirm Password</label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

            </div>


            {/* ERROR */}
            {error && (
              <p className="error-message">
                {error}
              </p>
            )}


            {/* CREATE ACCOUNT */}
            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>


          {/* LOGIN LINK */}
          <p className="register-text">

            Already have an account?{" "}

            <Link to="/login">
              Sign In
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

export default Register;