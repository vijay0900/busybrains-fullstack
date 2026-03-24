import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const token = localStorage.getItem("token");

  // 🔒 If no token → go to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // ✅ If token → allow access
  return children;
}

export default ProtectedRoute;