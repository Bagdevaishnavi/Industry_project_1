import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const VerifyEmail = () => {

    const { token } = useParams();
    const [status, setStatus] = useState("verifying"); // verifying | success | error
    const [message, setMessage] = useState("");

    useEffect(() => {
        const verify = async () => {
            try {
                const res = await axiosInstance.get(`/auth/verify-email/${token}`);
                setStatus("success");
                setMessage(res.data.message);
            } catch (error) {
                setStatus("error");
                setMessage(error.response?.data?.message || "Verification failed");
            }
        };

        verify();
    }, [token]);

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "100vh", background: "#131921" }}
        >
            <div className="card shadow-lg border-0 text-center p-4" style={{ width: "420px", borderRadius: "15px" }}>
                <div className="card-body">
                    {status === "verifying" && <h4>Verifying your email...</h4>}
                    {status === "success" && <h4 className="text-success">✅ {message}</h4>}
                    {status === "error" && <h4 className="text-danger">❌ {message}</h4>}

                    <Link to="/login" className="btn btn-dark mt-3">
                        Go to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default VerifyEmail;
