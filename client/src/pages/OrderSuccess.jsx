import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const OrderSuccess = () => {

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{
                minHeight: "80vh"
            }}
        >

            <div
                className="card shadow-lg border-0 text-center p-5"
                style={{
                    maxWidth: "600px",
                    width: "100%",
                    borderRadius: "15px"
                }}
            >

                <FaCheckCircle
                    size={80}
                    color="green"
                    className="mb-3"
                />

                <h2 className="fw-bold text-success">

                    Order Placed Successfully!

                </h2>

                <p className="text-muted mt-3">

                    Thank you for shopping with Amazon.

                    <br />

                    Your order has been placed successfully.

                </p>

                <div className="mt-4">

                    <Link
                        to="/my-orders"
                        className="btn btn-warning fw-bold me-3"
                    >

                        View My Orders

                    </Link>

                    <Link
                        to="/"
                        className="btn btn-dark fw-bold"
                    >

                        Continue Shopping

                    </Link>

                </div>

            </div>

        </div>

    );

};

export default OrderSuccess;