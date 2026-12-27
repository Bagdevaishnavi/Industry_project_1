import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

// Admin panel previously had NO login page at all — the layout rendered
// unconditionally and API calls just silently failed with 401s. This is
// the "Secure admin login (separate role)" feature from the doc.
const Login = () => {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            return toast.error("Email and password are required");
        }

        setLoading(true);

        try {
            const res = await axiosInstance.post("/auth/login", { email, password });
            const { accessToken, user } = res.data.data;

            if (user.role !== "admin" && user.role !== "subadmin") {
                toast.error("This account does not have admin access");
                setLoading(false);
                return;
            }

            localStorage.setItem("adminToken", accessToken);
            localStorage.setItem("adminUser", JSON.stringify(user));

            toast.success("Welcome back!");
            navigate("/dashboard");
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "100vh", background: "#131921" }}
        >
            <div className="card shadow-lg border-0" style={{ width: "400px", borderRadius: "12px" }}>
                <div className="card-body p-4">
                    <div className="text-center mb-4">
                        <h2 className="fw-bold" style={{ color: "#131921" }}>
                            Admin Console
                        </h2>
                        <p className="text-muted mb-0">Sign in to manage your store</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn w-100 fw-bold"
                            style={{ background: "#febd69", color: "#111" }}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
