import { Navigate } from "react-router-dom";

// Was previously an empty file — imported in App.jsx but never actually
// used, so every /admin/* page rendered with no auth check at all.
// Guards routes on: a token existing, AND the stored role being
// admin/subadmin (defense in depth alongside the server-side
// adminMiddleware check).
const ProtectedRoute = ({ children }) => {

    const token = localStorage.getItem("adminToken");
    const userRaw = localStorage.getItem("adminUser");
    const user = userRaw ? JSON.parse(userRaw) : null;

    if (!token || !user || (user.role !== "admin" && user.role !== "subadmin")) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
