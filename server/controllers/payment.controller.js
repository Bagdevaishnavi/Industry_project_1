import Order from "../models/order.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";
import {
    createRazorpayOrder,
    verifyRazorpaySignature,
    verifyRazorpayWebhookSignature
} from "../services/payment.service.js";

// ================= Create Razorpay Order =================
// Step 2 of the documented flow: client asks us to create a Razorpay
// order for an existing (unpaid) DB order before opening the checkout
// widget. We never trust an amount sent from the client — we always
// pull totalAmount from the order stored in our own database.

export const createOrder = asyncHandler(async (req, res) => {
    const { orderId } = req.body;

    if (!orderId) {
        throw new AppError("orderId is required", 400);
    }

    const order = await Order.findById(orderId);

    if (!order) {
        throw new AppError("Order not found", 404);
    }

    if (order.user.toString() !== req.user.id) {
        throw new AppError("Not authorized to pay for this order", 403);
    }

    if (order.paymentStatus === "Paid") {
        throw new AppError("Order is already paid", 400);
    }

    const razorpayOrder = await createRazorpayOrder({
        amount: order.totalAmount,
        receipt: order._id.toString()
    });

    order.razorpayOrderId = razorpayOrder.id;
    await order.save();

    return sendSuccess(res, 200, "Razorpay order created", {
        razorpayOrderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID
    });
});

// ================= Verify Payment (client-side confirmation) =================
// SECURITY FIX: the previous version had no Razorpay integration at all —
// a client could POST any orderId to /pay and it would be marked "Paid"
// with no proof a payment ever happened. This verifies the HMAC signature
// Razorpay returns before touching the order.

export const verifyPayment = asyncHandler(async (req, res) => {
    const {
        orderId,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    } = req.body;

    if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        throw new AppError("Missing payment verification fields", 400);
    }

    const isValid = verifyRazorpaySignature({
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        signature: razorpay_signature
    });

    if (!isValid) {
        throw new AppError("Payment verification failed: invalid signature", 400);
    }

    const order = await Order.findById(orderId);

    if (!order) {
        throw new AppError("Order not found", 404);
    }

    order.paymentStatus = "Paid";
    order.transactionId = razorpay_payment_id;
    order.paymentDate = new Date();
    order.orderStatus = order.orderStatus === "Placed" ? "Confirmed" : order.orderStatus;
    await order.save();

    return sendSuccess(res, 200, "Payment verified successfully", { order });
});

// ================= Razorpay Webhook =================
// Server-to-server confirmation, per the documented flow: "Never trust
// only client-side confirmation — always confirm via webhook too."
// This covers the case where the customer closes the browser before the
// client ever calls /verify. Requires the raw request body (see
// server.js, which mounts this route with express.raw()).

export const razorpayWebhook = asyncHandler(async (req, res) => {
    const signature = req.headers["x-razorpay-signature"];

    const isValid = verifyRazorpayWebhookSignature({
        rawBody: req.body,
        signature
    });

    if (!isValid) {
        throw new AppError("Invalid webhook signature", 400);
    }

    const event = JSON.parse(req.body.toString());

    if (event.event === "payment.captured") {
        const payment = event.payload.payment.entity;
        const order = await Order.findOne({ razorpayOrderId: payment.order_id });

        if (order && order.paymentStatus !== "Paid") {
            order.paymentStatus = "Paid";
            order.transactionId = payment.id;
            order.paymentDate = new Date();
            order.orderStatus = order.orderStatus === "Placed" ? "Confirmed" : order.orderStatus;
            await order.save();
        }
    }

    if (event.event === "payment.failed") {
        const payment = event.payload.payment.entity;
        const order = await Order.findOne({ razorpayOrderId: payment.order_id });

        if (order) {
            order.paymentStatus = "Failed";
            await order.save();
        }
    }

    // Razorpay just needs a 200 to know the webhook was received.
    return res.status(200).json({ received: true });
});

// ================= Cash on Delivery =================
// Explicit COD confirmation endpoint (kept separate from the Razorpay
// flow so "mark as paid" can never be called on an Online-payment order).

export const confirmCodOrder = asyncHandler(async (req, res) => {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
        throw new AppError("Order not found", 404);
    }

    if (order.user.toString() !== req.user.id) {
        throw new AppError("Not authorized", 403);
    }

    if (order.paymentMethod !== "COD") {
        throw new AppError("This order is not a COD order", 400);
    }

    return sendSuccess(res, 200, "COD order confirmed. Pay on delivery.", { order });
});

// ================= Payment Status =================

export const paymentStatus = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        throw new AppError("Order not found", 404);
    }

    return sendSuccess(res, 200, "Payment status fetched", {
        paymentStatus: order.paymentStatus,
        paymentMethod: order.paymentMethod
    });
});
