import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLoans = async () => {
    try {
      const response = await fetch(
        "http://localhost:8081/api/loans"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch loans");
      }

      const data = await response.json();

      setLoans(data);
    } catch (error) {
      console.error("Error fetching loans:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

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

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");

    navigate("/admin-login", {
      replace: true,
    });
  };

  return (
    <div className="admin-dashboard-page">

      {/* Sidebar */}

      <aside className="admin-sidebar">

        <div className="admin-sidebar-logo">
          LM
        </div>

        <h2>Loan Management</h2>

        <div className="admin-menu">

          <button className="admin-menu-active">
            Dashboard
          </button>

          <button
            onClick={() =>
              navigate("/admin-loans")
            }
          >
            Loan Applications
          </button>

        </div>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>


      {/* Main Content */}

      <main className="admin-dashboard-content">

        {/* Header */}

        <div className="admin-dashboard-header">

          <div>
            <h1>Admin Dashboard</h1>

            <p>
              Monitor and manage customer loan applications.
            </p>
          </div>

          <div className="admin-user">

            <div className="admin-avatar">
              A
            </div>

            <div>
              <strong>Administrator</strong>
              <span>Admin</span>
            </div>

          </div>

        </div>


        {/* Statistics */}

        <div className="admin-stats-grid">

          <div className="admin-stat-card">

            <div className="admin-stat-icon blue">
              📋
            </div>

            <div>
              <span>Total Applications</span>

              <h2>
                {loading ? "..." : totalLoans}
              </h2>
            </div>

          </div>


          <div className="admin-stat-card">

            <div className="admin-stat-icon orange">
              ⏳
            </div>

            <div>
              <span>Pending</span>

              <h2>
                {loading ? "..." : pendingLoans}
              </h2>
            </div>

          </div>


          <div className="admin-stat-card">

            <div className="admin-stat-icon green">
              ✓
            </div>

            <div>
              <span>Approved</span>

              <h2>
                {loading ? "..." : approvedLoans}
              </h2>
            </div>

          </div>


          <div className="admin-stat-card">

            <div className="admin-stat-icon red">
              ✕
            </div>

            <div>
              <span>Rejected</span>

              <h2>
                {loading ? "..." : rejectedLoans}
              </h2>
            </div>

          </div>

        </div>


        {/* Recent Applications */}

        <div className="admin-recent-card">

          <div className="admin-section-header">

            <div>
              <h2>Recent Applications</h2>

              <p>
                Review the latest customer loan applications.
              </p>
            </div>

            <button
              className="view-all-button"
              onClick={() =>
                navigate("/admin-loans")
              }
            >
              View All
            </button>

          </div>


          {/* Loading */}

          {loading && (
            <div className="admin-loading">
              Loading applications...
            </div>
          )}


          {/* Empty */}

          {!loading && loans.length === 0 && (
            <div className="admin-empty">
              No loan applications found.
            </div>
          )}


          {/* Applications */}

          {!loading &&
            loans.slice(-5).reverse().map((loan) => (

              <div
                className="admin-loan-row"
                key={loan.id}
              >

                <div className="admin-loan-id">
                  <strong>
                    #LN{String(loan.id).padStart(3, "0")}
                  </strong>

                  <span>
                    {loan.loanType || "Loan"}
                  </span>
                </div>


                <div className="admin-loan-amount">
                  ₹{formatAmount(loan.amount)}
                </div>


                <span
                  className={
                    loan.status?.toLowerCase() ===
                    "approved"
                      ? "admin-status approved"
                      : loan.status?.toLowerCase() ===
                        "rejected"
                      ? "admin-status rejected"
                      : "admin-status pending"
                  }
                >
                  {loan.status || "Pending"}
                </span>


                <button
                  className="review-button"
                  onClick={() =>
                    navigate("/admin-loans")
                  }
                >
                  Review
                </button>

              </div>

            ))}

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;