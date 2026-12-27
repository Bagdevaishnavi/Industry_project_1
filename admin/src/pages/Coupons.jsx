import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Coupons = () => {

    const [coupons, setCoupons] = useState([]);
    const [search, setSearch] = useState("");

    const getCoupons = async () => {

        try {

            const res = await axiosInstance.get("/coupon");

            setCoupons(res.data.coupons);

        }

        catch (error) {

            toast.error(
                error.response?.data?.message || "Failed to load coupons"
            );

        }

    };

    const deleteCoupon = async (id) => {

        const confirmDelete = window.confirm("Delete this coupon?");

        if (!confirmDelete) return;

        try {

            const res = await axiosInstance.delete(`/coupon/delete/${id}`);

            toast.success(res.data.message);

            getCoupons();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message || "Delete failed"
            );

        }

    };

    useEffect(() => {

        getCoupons();

    }, []);

    const filteredCoupons = coupons.filter((coupon) =>
        coupon.code.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">Coupons</h2>

                <Link
                    to="/add-coupon"
                    className="btn btn-primary"
                >
                    + Add Coupon
                </Link>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row">

                        <div className="col-md-5">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search Coupon Code..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                    </div>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>Coupon Code</th>
                                    <th>Discount</th>
                                    <th>Minimum Order</th>
                                    <th>Usage Limit</th>
                                    <th>Used</th>
                                    <th>Expiry Date</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>
                                {filteredCoupons.length > 0 ? (
                                    filteredCoupons.map((coupon) => (
                                        <tr key={coupon._id}>

                                            <td>
                                                <strong>{coupon.code}</strong>
                                            </td>

                                            <td>
                                                {coupon.discountType === "percent"
                                                    ? `${coupon.value}%`
                                                    : `₹${coupon.value}`}
                                            </td>

                                            <td>₹{coupon.minOrderValue}</td>

                                            <td>{coupon.usageLimit}</td>

                                            <td>{coupon.usedCount}</td>

                                            <td>
                                                {new Date(
                                                    coupon.expiryDate
                                                ).toLocaleDateString()}
                                            </td>

                                            <td>

                                                <span
                                                    className={`badge ${
                                                        coupon.isActive
                                                            ? "bg-success"
                                                            : "bg-danger"
                                                    }`}
                                                >
                                                    {coupon.isActive
                                                        ? "Active"
                                                        : "Inactive"}
                                                </span>

                                            </td>

                                            <td>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        deleteCoupon(coupon._id)
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>
                                    ))
                                ) : (
                                    <tr>

                                        <td
                                            colSpan="8"
                                            className="text-center py-4"
                                        >
                                            No Coupons Found
                                        </td>

                                    </tr>
                                )}
                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Coupons;