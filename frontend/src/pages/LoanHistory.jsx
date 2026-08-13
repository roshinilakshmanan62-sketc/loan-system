import React, { useEffect, useState } from "react";

function LoanHistory() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLoans = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/loans");

      if (!response.ok) {
        throw new Error("Failed to fetch loans");
      }

      const data = await response.json();

      console.log("Loan History:", data);

      setLoans(data);
      setError("");
    } catch (error) {
      console.error("Error fetching loan history:", error);
      setError(
        "Unable to load loan history. Please make sure backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchLoans();
  }, []);

  // Automatically refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchLoans();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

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

  const getStatusClass = (status) => {
    const currentStatus = status?.toLowerCase();

    if (currentStatus === "approved") {
      return "status approved";
    }

    if (currentStatus === "rejected") {
      return "status rejected";
    }

    return "status pending";
  };

  const getRemark = (status) => {
    const currentStatus = status?.toLowerCase();

    if (currentStatus === "approved") {
      return "Loan approved successfully";
    }

    if (currentStatus === "rejected") {
      return "Loan application rejected";
    }

    return "Application under review";
  };

  return (
    <div className="page-container">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Loan History</h1>

          <p>
            View the complete history of your loan applications.
          </p>
        </div>
      </div>

      {/* Application History Card */}
      <div className="loans-card">

        <div className="card-title">
          <div>
            <h2>Application History</h2>

            <p>
              Track your previous loan applications and decisions.
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading-message">
            Loading loan history...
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
                <h3>No Loan Applications</h3>

                <p>
                  You have not submitted any loan applications yet.
                </p>
              </div>
            ) : (
              <table>

                <thead>
                  <tr>
                    <th>Loan ID</th>
                    <th>Loan Type</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Applied Date</th>
                    <th>Decision Date</th>
                    <th>Remarks</th>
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

                      {/* Status */}
                      <td>
                        <span className={getStatusClass(loan.status)}>
                          {loan.status || "Pending"}
                        </span>
                      </td>

                      {/* Applied Date */}
                      <td>
                        {formatDate(loan.date)}
                      </td>

                      {/* Decision Date */}
                      <td>
                        {loan.decisionDate
                          ? formatDate(loan.decisionDate)
                          : "-"}
                      </td>

                      {/* Remarks */}
                      <td>
                        {getRemark(loan.status)}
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

export default LoanHistory;