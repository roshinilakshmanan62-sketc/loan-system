import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch loans from backend
  useEffect(() => {
    const fetchLoans = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:8081/api/loans"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch loans");
        }

        const data = await response.json();

        console.log("Dashboard Loans:", data);

        setLoans(data);
      } catch (error) {
        console.error("Error fetching loans:", error);

        setError(
          "Unable to load loan data. Please make sure backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLoans();
  }, []);

  // Logout
  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  // =========================
  // STATISTICS
  // =========================

  const totalLoans = loans.length;

  const pendingLoans = loans.filter(
    (loan) =>
      loan.status?.toLowerCase() === "pending"
  ).length;

  const approvedLoans = loans.filter(
    (loan) =>
      loan.status?.toLowerCase() === "approved"
  ).length;

  const rejectedLoans = loans.filter(
    (loan) =>
      loan.status?.toLowerCase() === "rejected"
  ).length;

  const totalAmount = loans.reduce(
    (total, loan) =>
      total + Number(loan.amount || 0),
    0
  );

  // Format amount
  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN").format(
      amount
    );
  };

  // Format date
  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const d = new Date(date);

    if (isNaN(d.getTime())) {
      return date;
    }

    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="dashboard-page">

      {/* =========================
          SIDEBAR
      ========================== */}

      <aside className="sidebar">

        <div className="logo">
          LM
        </div>

        <h2>Loan Management</h2>

        <nav>

          <button
            className="active"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/my-loans")}
          >
            My Loans
          </button>

          <button
            onClick={() => navigate("/apply-loan")}
          >
            Apply Loan
          </button>

          <button
            onClick={() => navigate("/loan-history")}
          >
            Loan History
          </button>

          <button
            onClick={() => navigate("/profile")}
          >
            Profile
          </button>

          <button
            onClick={() => navigate("/admin-loans")}
          >
            Admin Loans
          </button>

        </nav>

        <button
          className="logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>


      {/* =========================
          MAIN CONTENT
      ========================== */}

      <main className="dashboard-content">

        {/* Top Bar */}

        <div className="top-bar">

          <div>
            <h1>Dashboard</h1>

            <p>
              Welcome back! Here's your loan overview.
            </p>
          </div>

          <div className="user-info">

            <div className="avatar">
              U
            </div>

            <span>User</span>

          </div>

        </div>


        {/* =========================
            ERROR MESSAGE
        ========================== */}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}


        {/* =========================
            STATISTICS
        ========================== */}

        <div className="stats-grid">

          {/* Total Loans */}

          <div className="stat-card">

            <span className="stat-icon">
              💰
            </span>

            <div>

              <p>Total Loans</p>

              <h2>
                {loading ? "..." : totalLoans}
              </h2>

            </div>

          </div>


          {/* Pending */}

          <div className="stat-card">

            <span className="stat-icon">
              ⏳
            </span>

            <div>

              <p>Pending Loans</p>

              <h2>
                {loading ? "..." : pendingLoans}
              </h2>

            </div>

          </div>


          {/* Approved */}

          <div className="stat-card">

            <span className="stat-icon">
              ✅
            </span>

            <div>

              <p>Approved Loans</p>

              <h2>
                {loading ? "..." : approvedLoans}
              </h2>

            </div>

          </div>


          {/* Rejected */}

          <div className="stat-card">

            <span className="stat-icon">
              ❌
            </span>

            <div>

              <p>Rejected Loans</p>

              <h2>
                {loading ? "..." : rejectedLoans}
              </h2>

            </div>

          </div>


          {/* Total Amount */}

          <div className="stat-card">

            <span className="stat-icon">
              💳
            </span>

            <div>

              <p>Total Amount</p>

              <h2>
                {loading
                  ? "..."
                  : `₹${formatAmount(totalAmount)}`
                }
              </h2>

            </div>

          </div>

        </div>


        {/* =========================
            RECENT LOANS
        ========================== */}

        <div className="recent-section">

          <div className="section-header">

            <div>

              <h2>
                Recent Loan Applications
              </h2>

              <p>
                Track your latest loan applications
              </p>

            </div>


            <button
              className="apply-button"
              onClick={() =>
                navigate("/apply-loan")
              }
            >
              + Apply for Loan
            </button>

          </div>


          {/* Loan Table */}

          <div className="loan-table">

            {/* Header */}

            <div className="table-header">

              <span>Loan ID</span>

              <span>Loan Type</span>

              <span>Amount</span>

              <span>Status</span>

              <span>Date</span>

            </div>


            {/* Loading */}

            {loading && (

              <div className="table-row">

                <span>
                  Loading...
                </span>

              </div>

            )}


            {/* No Loans */}

            {!loading &&
              !error &&
              loans.length === 0 && (

                <div className="table-row">

                  <span>
                    No loan applications found.
                  </span>

                </div>

              )}


            {/* Loans */}

            {!loading &&
              !error &&
              loans.map((loan) => {

                const status =
                  loan.status?.toLowerCase();

                return (

                  <div
                    className="table-row"
                    key={loan.id}
                  >

                    {/* Loan ID */}

                    <span>
                      #LN
                      {String(loan.id).padStart(
                        3,
                        "0"
                      )}
                    </span>


                    {/* Loan Type */}

                    <span>
                      {loan.loanType || "-"}
                    </span>


                    {/* Amount */}

                    <span>
                      ₹
                      {formatAmount(
                        loan.amount
                      )}
                    </span>


                    {/* Status */}

                    <span
                      className={
                        status === "approved"
                          ? "status approved"
                          : status === "rejected"
                          ? "status rejected"
                          : "status pending"
                      }
                    >
                      {loan.status || "Pending"}
                    </span>


                    {/* Date */}

                    <span>
                      {formatDate(loan.date)}
                    </span>

                  </div>

                );
              })}

          </div>


          {/* View All Loans */}

          {!loading &&
            loans.length > 0 && (

              <div
                style={{
                  marginTop: "20px",
                  textAlign: "right",
                }}
              >

                <button
                  className="apply-button"
                  onClick={() =>
                    navigate("/my-loans")
                  }
                >
                  View All Loans →
                </button>

              </div>

            )}

        </div>

      </main>

    </div>
  );
}

export default Dashboard;