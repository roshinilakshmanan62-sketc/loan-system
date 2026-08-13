import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ApplyLoan() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    loanType: "",
    amount: "",
    tenure: "",
    employmentType: "",
    monthlyIncome: "",
    purpose: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSuccessMessage("");
    setErrorMessage("");
  };

  // Submit loan application
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    const amount = Number(formData.amount);
    const income = Number(formData.monthlyIncome);
    const tenure = Number(formData.tenure);

    // =========================
    // Get logged-in user
    // =========================

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("Please login before applying for a loan.");
      navigate("/login");
      return;
    }

    let user;

    try {
      user = JSON.parse(storedUser);
    } catch (error) {
      console.error("Invalid user data:", error);

      localStorage.removeItem("user");

      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    const userId = user?.id;

    if (!userId) {
      alert(
        "User information is missing. Please logout and login again."
      );
      return;
    }

    // =========================
    // Validation
    // =========================

    if (amount <= 0) {
      alert("Please enter a valid loan amount.");
      return;
    }

    if (income <= 0) {
      alert("Please enter a valid monthly income.");
      return;
    }

    if (tenure <= 0) {
      alert("Please select a valid loan tenure.");
      return;
    }

    // Eligibility validation
    if (amount > income * 20) {
      alert(
        "Loan amount is too high compared to your monthly income."
      );
      return;
    }

    try {
      setSubmitting(true);

      // =========================
      // Submit Loan
      // =========================

      const response = await fetch(
        `http://localhost:8081/api/loans?userId=${userId}`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            loanType: formData.loanType,
            amount: amount,

            status: "Pending",

            date: new Date()
              .toISOString()
              .split("T")[0],

            tenure: tenure,
            employmentType: formData.employmentType,
            monthlyIncome: income,
            purpose: formData.purpose,

            decisionDate: null,
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(
          errorText || "Loan application failed"
        );
      }

      const data = await response.json();

      console.log(
        "Loan saved successfully:",
        data
      );

      setSuccessMessage(
        "Loan application submitted successfully!"
      );

      // =========================
      // Clear form
      // =========================

      setFormData({
        loanType: "",
        amount: "",
        tenure: "",
        employmentType: "",
        monthlyIncome: "",
        purpose: "",
      });

    } catch (error) {
      console.error(
        "Loan submission error:",
        error
      );

      setErrorMessage(
        "Unable to submit loan application. Please make sure the backend is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Apply for Loan</h1>

          <p>
            Submit your loan application quickly and securely.
          </p>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="success-message">
          ✓ {successMessage}
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="error-message">
          {errorMessage}
        </div>
      )}

      {/* Loan Form */}
      <div className="loan-form-card">

        <div className="card-title">
          <div>
            <h2>Loan Application Form</h2>

            <p>
              Enter your details to apply for a loan.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            {/* Loan Type */}
            <div className="form-group">
              <label>Loan Type</label>

              <select
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select loan type
                </option>

                <option value="Personal Loan">
                  Personal Loan
                </option>

                <option value="Education Loan">
                  Education Loan
                </option>

                <option value="Home Loan">
                  Home Loan
                </option>

                <option value="Vehicle Loan">
                  Vehicle Loan
                </option>
              </select>
            </div>

            {/* Loan Amount */}
            <div className="form-group">
              <label>Loan Amount</label>

              <input
                type="number"
                name="amount"
                min="1000"
                placeholder="Enter loan amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>

            {/* Loan Tenure */}
            <div className="form-group">
              <label>Loan Tenure</label>

              <select
                name="tenure"
                value={formData.tenure}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select tenure
                </option>

                <option value="12">
                  12 Months
                </option>

                <option value="24">
                  24 Months
                </option>

                <option value="36">
                  36 Months
                </option>

                <option value="48">
                  48 Months
                </option>

                <option value="60">
                  60 Months
                </option>
              </select>
            </div>

            {/* Employment Type */}
            <div className="form-group">
              <label>Employment Type</label>

              <select
                name="employmentType"
                value={formData.employmentType}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select employment type
                </option>

                <option value="Salaried">
                  Salaried
                </option>

                <option value="Self Employed">
                  Self Employed
                </option>

                <option value="Business">
                  Business
                </option>
              </select>
            </div>

            {/* Monthly Income */}
            <div className="form-group">
              <label>Monthly Income</label>

              <input
                type="number"
                name="monthlyIncome"
                min="1000"
                placeholder="Enter monthly income"
                value={formData.monthlyIncome}
                onChange={handleChange}
                required
              />
            </div>

            {/* Purpose */}
            <div className="form-group">
              <label>Purpose of Loan</label>

              <input
                type="text"
                name="purpose"
                placeholder="Example: Education, Medical, Home"
                value={formData.purpose}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="form-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate("/dashboard")}
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-loan-button"
              disabled={submitting}
            >
              {submitting
                ? "Submitting..."
                : "Submit Application"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ApplyLoan;