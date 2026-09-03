import { Navigate } from "react-router-dom";
export default function ProtectedRoute({ children }) { return localStorage.getItem("tripnest_token") ? children : <Navigate to="/login" replace />; }
