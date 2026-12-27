import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import DashboardCard from "../components/DashboardCard";
import {
    FaBoxOpen,
    FaUsers,
    FaShoppingCart,
    FaList,
    FaRupeeSign,
    FaExclamationTriangle
} from "react-icons/fa";

const Dashboard = () => {

    const [dashboard, setDashboard] = useState({

        totalProducts: 0,
        totalUsers: 0,
        totalOrders: 0,
        totalCategories: 0,
        totalRevenue: 0,
        lowStockCount: 0

    });

    const getDashboard = async () => {

        try {

            // Uses /admin/dashboard (canonical, consolidated endpoint —
            // the standalone /dashboard route is kept for backward
            // compatibility but both now point at the same controller).
            const res = await axiosInstance.get("/admin/dashboard");

            setDashboard(res.data.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getDashboard();

    }, []);

    return (

        <div className="container-fluid p-4">

            <h2
                className="fw-bold mb-4 text-center"
            >
                Dashboard
            </h2>

            <div className="row g-4">

                <div className="col-lg-3 col-md-6">

                    <DashboardCard

                        title="Products"

                        value={dashboard.totalProducts}

                        icon={<FaBoxOpen />}

                        color="#0d6efd"

                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard

                        title="Users"

                        value={dashboard.totalUsers}

                        icon={<FaUsers />}

                        color="#198754"

                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard

                        title="Orders"

                        value={dashboard.totalOrders}

                        icon={<FaShoppingCart />}

                        color="#ffc107"

                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard

                        title="Categories"

                        value={dashboard.totalCategories}

                        icon={<FaList />}

                        color="#dc3545"

                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard

                        title="Revenue (Paid Orders)"

                        value={`₹${(dashboard.totalRevenue || 0).toLocaleString("en-IN")}`}

                        icon={<FaRupeeSign />}

                        color="#20c997"

                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard

                        title="Low Stock Items"

                        value={dashboard.lowStockCount}

                        icon={<FaExclamationTriangle />}

                        color="#fd7e14"

                    />

                </div>

            </div>

        </div>

    );

};

export default Dashboard;
