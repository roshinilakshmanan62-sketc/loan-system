import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyLoans from "./pages/MyLoans";
import ApplyLoan from "./pages/ApplyLoan";
import LoanHistory from "./pages/LoanHistory";
import Profile from "./pages/Profile";

import AdminLogin from "./pages/AdminLogin";
import AdminLoans from "./pages/AdminLoans";

import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

function App() {
  return (
    <Routes>

      {/* =========================
          DEFAULT ROUTE
      ========================== */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />


      {/* =========================
          USER SECTION
      ========================== */}

      {/* User Login */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* User Register */}
      <Route
        path="/register"
        element={<Register />}
      />

      {/* User Dashboard */}
      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      {/* My Loans */}
      <Route
        path="/my-loans"
        element={<MyLoans />}
      />

      {/* Apply Loan */}
      <Route
        path="/apply-loan"
        element={<ApplyLoan />}
      />

      {/* Loan History */}
      <Route
        path="/loan-history"
        element={<LoanHistory />}
      />

      {/* User Profile */}
      <Route
        path="/profile"
        element={<Profile />}
      />


      {/* =========================
          ADMIN SECTION
      ========================== */}

      {/* Admin Login */}
      <Route
        path="/admin-login"
        element={<AdminLogin />}
      />

      {/* Protected Admin Dashboard */}
      <Route
        path="/admin-loans"
        element={
          <ProtectedAdminRoute>
            <AdminLoans />
          </ProtectedAdminRoute>
        }
      />


      {/* =========================
          UNKNOWN URL
          Redirect to Login
      ========================== */}

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default App;