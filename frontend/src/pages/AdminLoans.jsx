import React, { useEffect, useState } from "react";

function AdminLoans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");

  // Fetch all loans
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

      console.log("Admin - Loans:", data);

      setLoans(data);
    } catch (error) {
      console.error("Error fetching loans:", error);

      setError(
        "Unable to load loans. Please make sure backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  // Update Loan Status
  const updateLoanStatus = async (id, status) => {
    const action =
      status.toLowerCase() === "approved"
        ? "approve"
        : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this loan?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setProcessingId(id);

      const response = await fetch(
        `http://localhost:8081/api/loans/${id}/status?status=${status}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Failed to update loan");
      }

      const updatedLoan = await response.json();

      console.log("Updated Loan:", updatedLoan);

      if (status === "Approved") {
        alert("Loan Approved successfully!");
      } else {
        alert("Loan Rejected successfully!");
      }

      // Update current list immediately
      setLoans((previousLoans) =>
        previousLoans.map((loan) =>
          loan.id === id ? updatedLoan : loan
        )
      );
    } catch (error) {
      console.error("Update loan error:", error);

      alert(
        "Unable to update loan. Please make sure backend is running."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // Approve Loan
  const handleApprove = (id) => {
    updateLoanStatus(id, "Approved");
  };

  // Reject Loan
  const handleReject = (id) => {
    updateLoanStatus(id, "Rejected");
  };

  // Format amount
  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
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

  return (
    <div className="page-container">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Admin Loan Management</h1>

          <p>
            Review and manage all customer loan applications.
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* Loan Card */}
      <div className="loans-card">

        <div className="card-title">
          <div>
            <h2>Loan Applications</h2>

            <p>
              Approve or reject pending loan applications.
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading-message">
            Loading loan applications...
          </div>
        )}

        {/* Table */}
        {!loading && !error && (
          <div className="table-container">

            {loans.length === 0 ? (
              <div className="empty-message">

                <h3>No Loan Applications</h3>

                <p>
                  There are no loan applications available.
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
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {loans.map((loan) => (

                    <tr key={loan.id}>

                      {/* Loan ID */}
                      <td>
                        #LN{String(loan.id).padStart(3, "0")}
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
                        <span
                          className={
                            loan.status?.toLowerCase() ===
                            "approved"
                              ? "status approved"
                              : loan.status?.toLowerCase() ===
                                "rejected"
                              ? "status rejected"
                              : "status pending"
                          }
                        >
                          {loan.status || "Pending"}
                        </span>
                      </td>

                      {/* Applied Date */}
                      <td>
                        {formatDate(loan.date)}
                      </td>

                      {/* Decision Date */}
                      <td>
                        {formatDate(loan.decisionDate)}
                      </td>

                      {/* Action */}
                      <td>

                        {loan.status?.toLowerCase() ===
                        "pending" ? (

                          <div className="admin-actions">

                            {/* Approve */}
                            <button
                              className="approve-button"
                              disabled={
                                processingId === loan.id
                              }
                              onClick={() =>
                                handleApprove(loan.id)
                              }
                            >
                              {processingId === loan.id
                                ? "Processing..."
                                : "Approve"}
                            </button>

                            {/* Reject */}
                            <button
                              className="reject-button"
                              disabled={
                                processingId === loan.id
                              }
                              onClick={() =>
                                handleReject(loan.id)
                              }
                            >
                              {processingId === loan.id
                                ? "Processing..."
                                : "Reject"}
                            </button>

                          </div>

                        ) : (

                          <span className="decision-completed">
                            Decision Completed
                          </span>

                        )}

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

export default AdminLoans;