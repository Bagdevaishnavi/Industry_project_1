import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const MyOrders = () => {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getOrders();

    }, []);

    const getOrders = async () => {

        try {

            const res = await axiosInstance.get("/order/my-orders");

            setOrders(res.data.orders);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load orders"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "Placed":
                return "secondary";

            case "Confirmed":
                return "primary";

            case "Shipped":
                return "info";

            case "Out for Delivery":
                return "warning";

            case "Delivered":
                return "success";

            case "Cancelled":
                return "danger";

            case "Returned":
                return "dark";

            default:
                return "secondary";

        }

    };

    const getPaymentBadge = (status) => {

        switch (status) {

            case "Paid":
                return "success";

            case "Pending":
                return "warning";

            case "Failed":
                return "danger";

            default:
                return "secondary";

        }

    };

    if (loading) {

        return (

            <div className="container py-5 text-center">

                <h5>Loading Orders...</h5>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">

                My Orders

            </h2>

            {

                orders.length === 0 ?

                    (

                        <div className="text-center py-5">

                            <h4>No Orders Found</h4>

                            <p>You haven't placed any orders yet.</p>

                            <Link
                                to="/"
                                className="btn btn-warning fw-bold"
                            >

                                Continue Shopping

                            </Link>

                        </div>

                    )

                    : orders.map((order) => (

                        <div
                            key={order._id}
                            className="card shadow-sm mb-4"
                        >

                            <div className="card-body">

                                <div className="d-flex justify-content-between mb-3">

                                    <div>

                                        <h6>Order ID</h6>

                                        <strong>{order._id}</strong>

                                    </div>

                                    <div>

                                        <span
                                            className={`badge bg-${getStatusBadge(
                                                order.orderStatus
                                            )}`}
                                        >

                                            {order.orderStatus}

                                        </span>

                                    </div>

                                </div>

                                <hr />

                                {

                                    order.items.map((item) => (

                                        <div
                                            key={item.product}
                                            className="d-flex align-items-center mb-3"
                                        >

                                            <img
                                                src={`http://localhost:8080${item.image}`}
                                                alt={item.title}
                                                style={{
                                                    width: "90px",
                                                    height: "90px",
                                                    objectFit: "cover",
                                                    borderRadius: "8px"
                                                }}
                                            />

                                            <div className="ms-3 flex-grow-1">

                                                <h5>{item.title}</h5>

                                                <p className="mb-1">

                                                    Quantity : {item.qty}

                                                </p>

                                                <strong>

                                                    ₹{item.price}

                                                </strong>

                                            </div>

                                        </div>

                                    ))

                                }

                                <hr />

                                <div className="row">

                                    <div className="col-md-3">

                                        <strong>Total</strong>

                                        <br />

                                        ₹{order.totalAmount}

                                    </div>

                                    <div className="col-md-3">

                                        <strong>Payment</strong>

                                        <br />

                                        {order.paymentMethod}

                                    </div>

                                    <div className="col-md-3">

                                        <strong>Payment Status</strong>

                                        <br />

                                        <span
                                            className={`badge bg-${getPaymentBadge(
                                                order.paymentStatus
                                            )}`}
                                        >

                                            {order.paymentStatus}

                                        </span>

                                    </div>

                                    <div className="col-md-3">

                                        <strong>Order Date</strong>

                                        <br />

                                        {

                                            new Date(
                                                order.createdAt
                                            ).toLocaleDateString()

                                        }

                                    </div>

                                </div>

                                <div className="mt-4 d-flex gap-2 flex-wrap">

                                    <Link
                                        to={`/order-details/${order._id}`}
                                        className="btn btn-warning fw-bold"
                                    >

                                        View Details

                                    </Link>

                                    {

                                        order.orderStatus === "Delivered" &&

                                        order.items.map((item) => (

                                            <button
                                                key={item.product}
                                                className="btn btn-success"
                                                onClick={() =>
                                                    navigate(`/product/${item.product}`)
                                                }
                                            >

                                                Write Review

                                            </button>

                                        ))

                                    }

                                </div>

                            </div>

                        </div>

                    ))

            }

        </div>

    );

};

export default MyOrders;