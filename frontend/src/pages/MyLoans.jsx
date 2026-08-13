import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyLoans() {
  const navigate = useNavigate();

  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch loans from backend
  useEffect(() => {
    fetch("http://localhost:8081/api/loans")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch loans");
        }

        return response.json();
      })
      .then((data) => {
        console.log("Loans from backend:", data);
        setLoans(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching loans:", error);
        setError("Unable to load loans. Please try again.");
        setLoading(false);
      });
  }, []);

  // Format amount
  const formatAmount = (amount) => {
    return Number(amount).toLocaleString("en-IN");
  };

  // Format date
  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Summary calculations
  const totalLoans = loans.length;

  const approvedLoans = loans.filter(
    (loan) =>
      loan.status?.toLowerCase() === "approved"
  ).length;

  const pendingLoans = loans.filter(
    (loan) =>
      loan.status?.toLowerCase() === "pending"
  ).length;

  const totalAmount = loans.reduce(
    (total, loan) => total + Number(loan.amount || 0),
    0
  );

  return (
    <div className="page-container">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>My Loans</h1>

          <p>
            View and manage all your loan applications
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate("/apply-loan")}
        >
          + Apply for Loan
        </button>
      </div>

      {/* Loan Summary */}
      <div className="loan-summary">

        <div className="summary-card">
          <span>Total Loans</span>
          <strong>{totalLoans}</strong>
        </div>

        <div className="summary-card">
          <span>Approved</span>
          <strong>{approvedLoans}</strong>
        </div>

        <div className="summary-card">
          <span>Pending</span>
          <strong>{pendingLoans}</strong>
        </div>

        <div className="summary-card">
          <span>Total Amount</span>

          <strong>
            ₹{formatAmount(totalAmount)}
          </strong>
        </div>

      </div>

      {/* All Loans */}
      <div className="loans-card">

        <div className="card-title">
          <div>
            <h2>All Loan Applications</h2>

            <p>
              Your complete loan application history
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading-message">
            Loading your loans...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Table */}
        {!loading && !error && (
          <div className="table-container">

            {loans.length === 0 ? (
              <div className="empty-message">
                <h3>No Loans Found</h3>

                <p>
                  You have not submitted any loan applications yet.
                </p>

                <button
                  className="primary-btn"
                  onClick={() => navigate("/apply-loan")}
                >
                  Apply for Your First Loan
                </button>
              </div>
            ) : (
              <table>

                <thead>
                  <tr>
                    <th>Loan ID</th>
                    <th>Loan Type</th>
                    <th>Amount</th>
                    <th>Interest</th>
                    <th>Tenure</th>
                    <th>EMI</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>

                  {loans.map((loan) => (

                    <tr key={loan.id}>

                      {/* Loan ID */}
                      <td>
                        #LN
                        {String(loan.id).padStart(3, "0")}
                      </td>

                      {/* Loan Type */}
                      <td>
                        {loan.loanType || "-"}
                      </td>

                      {/* Amount */}
                      <td>
                        ₹{formatAmount(loan.amount)}
                      </td>

                      {/* Interest */}
                      <td>
                        -
                      </td>

                      {/* Tenure */}
                      <td>
                        -
                      </td>

                      {/* EMI */}
                      <td>
                        -
                      </td>

                      {/* Status */}
                      <td>

                        <span
                          className={
                            loan.status?.toLowerCase() === "approved"
                              ? "status approved"
                              : loan.status?.toLowerCase() === "rejected"
                              ? "status rejected"
                              : "status pending"
                          }
                        >
                          {loan.status || "Pending"}
                        </span>

                      </td>

                      {/* Date */}
                      <td>
                        {formatDate(loan.date)}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>
            )}

          </div>
        )}

      </div>

    </div>
  );
}

export default MyLoans;