import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    FaUserCircle,
    FaBoxOpen,
    FaHeart,
    FaKey,
    FaSignOutAlt
} from "react-icons/fa";

const Profile = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    useEffect(() => {

        const userData = localStorage.getItem("user");

        if (userData) {

            setUser(JSON.parse(userData));

        }

    }, []);

    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/login");

    };

    return (

        <div
            className="container py-5"
            style={{ minHeight: "80vh" }}
        >

            <div
                className="card shadow border-0 mx-auto"
                style={{
                    maxWidth: "700px",
                    borderRadius: "15px"
                }}
            >

                <div
                    className="card-header text-white"
                    style={{ background: "#131921" }}
                >

                    <h3 className="mb-0">

                        <FaUserCircle className="me-2" />

                        My Account

                    </h3>

                </div>

                <div className="card-body">

                    <h5 className="fw-bold">

                        {user?.name}

                    </h5>

                    <p className="mb-1">

                        <strong>Email : </strong>

                        {user?.email}

                    </p>

                    <p>

                        <strong>Phone : </strong>

                        {user?.phone}

                    </p>

                    <hr />

                    <div className="list-group">

                        <Link
                            to="/orders"
                            className="list-group-item list-group-item-action"
                        >

                            <FaBoxOpen className="me-2" />

                            My Orders

                        </Link>

                        <Link
                            to="/wishlist"
                            className="list-group-item list-group-item-action"
                        >

                            <FaHeart className="me-2 text-danger" />

                            My Wishlist

                        </Link>

                        <Link
                            to="/address"
                            className="list-group-item list-group-item-action"
                        >
                            Manage Address
                        </Link>

                        <Link
                            to="/change-password"
                            className="list-group-item list-group-item-action"
                        >

                            <FaKey className="me-2 text-warning" />

                            Change Password

                        </Link>

                    </div>

                    <button
                        onClick={handleLogout}
                        className="btn btn-danger mt-4 w-100"
                    >

                        <FaSignOutAlt className="me-2" />

                        Logout

                    </button>

                </div>

            </div>

        </div>

    );

};

export default Profile;