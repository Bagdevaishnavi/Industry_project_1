import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Checkout = () => {

    const navigate = useNavigate();

    const location = useLocation();

    const [cartItems, setCartItems] = useState([]);

    const [addresses, setAddresses] = useState([]);

    const [selectedAddress, setSelectedAddress] = useState(0);

    const [paymentMethod, setPaymentMethod] = useState("COD");

    const [couponCode, setCouponCode] = useState("");

    const [discount, setDiscount] = useState(0);

    useEffect(() => {

        getAddresses();

        if (location.state?.product) {

            setCartItems([

                {

                    ...location.state.product,

                    qty: location.state.qty || 1,

                    isBuyNow: true

                }

            ]);

        }

        else {

            getCart();

        }

    }, []);

    const getCart = async () => {

        try {

            const res = await axiosInstance.get("/cart");

            if (res.data.cart) {

                const items = res.data.cart.items.map((item) => ({

                    ...item.product,

                    qty: item.qty,

                    price: item.price

                }));

                setCartItems(items);

            }

        }

        catch (error) {

            toast.error("Failed to load cart");

        }

    };

    const getAddresses = () => {

        const data = localStorage.getItem("addresses");

        if (data) {

            const list = JSON.parse(data);

            setAddresses(list);

        }

    };

    const subtotal = cartItems.reduce(

        (total, item) =>

            total +

            ((item.discountPrice > 0

                ? item.discountPrice

                : item.price) * item.qty),

        0

    );

    const deliveryCharge = subtotal > 500 ? 0 : 50;

    const taxAmount = Math.round(subtotal * 0.05);

    const totalAmount =

        subtotal +

        deliveryCharge +

        taxAmount -

        discount;

    const applyCoupon = async () => {

        if (!couponCode) {

            return toast.error("Enter Coupon Code");

        }

        try {

            const res = await axiosInstance.post(

                "/coupon/apply",

                {

                    code: couponCode,

                    amount: subtotal

                }

            );

            setDiscount(res.data.discountAmount);

            toast.success("Coupon Applied Successfully");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Invalid Coupon"

            );

        }

    };

    // Loads the Razorpay checkout script once, on demand.
    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) return resolve(true);
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    // Real Razorpay flow, following the documented steps:
    // 1) create the DB order (unpaid)  2) ask our server to create a
    // Razorpay order  3) open the Razorpay widget  4) on success, send
    // the payment id/signature back to our server to verify  5) our
    // server also gets a webhook independently, so payment still
    // confirms even if the browser is closed before step 4.
    const payWithRazorpay = async (orderId) => {
        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded) {
            toast.error("Unable to load payment gateway. Please try again.");
            return;
        }

        const { data } = await axiosInstance.post("/payment/create-order", { orderId });
        const { razorpayOrderId, amount, currency, keyId } = data.data;

        const options = {
            key: keyId,
            amount,
            currency,
            name: "Amazon Clone",
            description: "Order Payment",
            order_id: razorpayOrderId,
            handler: async (response) => {
                try {
                    await axiosInstance.post("/payment/verify", {
                        orderId,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature
                    });
                    toast.success("Payment successful!");
                    navigate("/my-orders");
                } catch (err) {
                    toast.error(err.response?.data?.message || "Payment verification failed");
                    navigate("/my-orders");
                }
            },
            theme: { color: "#131921" }
        };

        const rzp = new window.Razorpay(options);
        rzp.on("payment.failed", () => {
            toast.error("Payment failed. You can retry from My Orders.");
            navigate("/my-orders");
        });
        rzp.open();
    };

    const placeOrder = async () => {

        if (addresses.length === 0) {

            return toast.error("Please Add Address");

        }

        try {

            const orderData = {

                shippingAddress: addresses[selectedAddress],

                paymentMethod,

                discount,

                taxAmount,

                deliveryCharge,

                totalAmount

            };

            // Buy Now Product
            if (cartItems.length === 1 && cartItems[0].isBuyNow) {

                orderData.buyNowProduct = {

                    ...cartItems[0],

                    qty: cartItems[0].qty

                };

            }

            const res = await axiosInstance.post(

                "/order/place",

                orderData

            );

            const createdOrder = res.data.order || res.data.data?.order;

            if (paymentMethod === "Online" && createdOrder?._id) {
                toast.success("Order created — opening payment...");
                await payWithRazorpay(createdOrder._id);
                return;
            }

            toast.success(res.data.message);
            navigate("/my-orders");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Order Failed"

            );

        }

    };

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">

                Checkout

            </h2>

            <div className="row">

                <div className="col-lg-8">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5 className="mb-3">

                                Delivery Address

                            </h5>

                            {

                                addresses.length > 0 ?

                                    addresses.map((address, index) => (

                                        <div

                                            key={index}

                                            className="form-check border rounded p-3 mb-3"

                                        >

                                            <input

                                                type="radio"

                                                className="form-check-input"

                                                checked={selectedAddress === index}

                                                onChange={() =>

                                                    setSelectedAddress(index)

                                                }

                                            />

                                            <label className="form-check-label ms-2">

                                                <strong>

                                                    {address.fullName}

                                                </strong>

                                                <br />

                                                {address.phone}

                                                <br />

                                                {address.address}

                                                <br />

                                                {address.city},

                                                {" "}

                                                {address.state}

                                                {" - "}

                                                {address.pincode}

                                            </label>

                                        </div>

                                    ))

                                    :

                                    <p>

                                        No Address Found

                                    </p>

                            }

                        </div>

                    </div>

                </div>

                <div className="col-lg-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h4>

                                Order Summary

                            </h4>

                            <hr />

                            <p>

                                Subtotal :

                                <strong className="float-end">

                                    ₹{subtotal}

                                </strong>

                            </p>

                            <p>

                                Delivery :

                                <strong className="float-end">

                                    ₹{deliveryCharge}

                                </strong>

                            </p>

                            <p>

                                Tax :

                                <strong className="float-end">

                                    ₹{taxAmount}

                                </strong>

                            </p>

                            <p className="text-success">

                                Discount :

                                <strong className="float-end">

                                    -₹{discount}

                                </strong>

                            </p>

                            <hr />

                            <h4>

                                Total

                                <span className="float-end">

                                    ₹{totalAmount}

                                </span>

                            </h4>

                            <input

                                className="form-control mt-3"

                                placeholder="Coupon Code"

                                value={couponCode}

                                onChange={(e) =>

                                    setCouponCode(e.target.value)

                                }

                            />

                            <button

                                className="btn btn-outline-primary w-100 mt-2"

                                onClick={applyCoupon}

                            >

                                Apply Coupon

                            </button>

                            <select

                                className="form-select mt-3"

                                value={paymentMethod}

                                onChange={(e) =>

                                    setPaymentMethod(e.target.value)

                                }

                            >

                                <option value="COD">

                                    Cash On Delivery

                                </option>

                                <option value="Online">

                                    Online Payment

                                </option>

                            </select>

                            <button

                                className="btn btn-warning w-100 mt-4 fw-bold"

                                onClick={placeOrder}

                            >

                                Place Order

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Checkout;