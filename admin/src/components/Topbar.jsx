import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const Topbar = () => {

    const navigate = useNavigate();
    const userRaw = localStorage.getItem("adminUser");
    const user = userRaw ? JSON.parse(userRaw) : null;

    const handleLogout = async () => {
        try {
            await axiosInstance.post("/auth/logout");
        } catch {
            // even if the server call fails, clear local session
        }
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
        navigate("/login");
    };

    return (

        <div
            className="bg-white shadow-sm px-4 py-3 d-flex justify-content-between align-items-center"
        >

            <h4 className="m-0">
                Admin Panel
            </h4>

            <div className="d-flex align-items-center gap-3">

                <span>Welcome, {user?.name || "Admin"} 👋</span>

                <button
                    className="btn btn-sm btn-outline-dark"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </div>

    );

};

export default Topbar;
