import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const ForgotPassword = () => {

    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            return toast.error("Please enter your email");
        }

        setLoading(true);

        try {
            const res = await axiosInstance.post("/auth/forgot-password", { email });
            toast.success(res.data.message);
            setSent(true);
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "100vh", background: "#131921" }}
        >
            <div className="card shadow-lg border-0" style={{ width: "400px", borderRadius: "15px" }}>
                <div className="card-body p-4">
                    <h2 className="text-center fw-bold mb-3" style={{ color: "#131921" }}>
                        Forgot Password
                    </h2>

                    {sent ? (
                        <p className="text-center text-muted">
                            If that email is registered, a reset link has been sent. Please check your inbox.
                        </p>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="form-label fw-semibold">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn w-100 fw-bold"
                                style={{ background: "#febd69", color: "#111" }}
                            >
                                {loading ? "Sending..." : "Send Reset Link"}
                            </button>
                        </form>
                    )}

                    <hr />

                    <div className="text-center">
                        <Link to="/login" className="text-decoration-none fw-bold">
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
