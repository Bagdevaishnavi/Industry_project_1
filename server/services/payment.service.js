import Razorpay from "razorpay";
import crypto from "crypto";

// Single Razorpay client instance, built lazily so the app doesn't crash
// on boot if keys aren't set yet (e.g. first-time setup / COD-only demo).
let razorpayInstance = null;

const getRazorpayInstance = () => {
    if (razorpayInstance) return razorpayInstance;

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
        throw new Error("Razorpay keys are not configured on the server (.env)");
    }

    razorpayInstance = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    return razorpayInstance;
};

// Creates a Razorpay order for the given amount (in rupees). Razorpay
// expects the smallest currency unit (paise), so we multiply by 100.
export const createRazorpayOrder = async ({ amount, receipt }) => {
    const instance = getRazorpayInstance();

    return instance.orders.create({
        amount: Math.round(amount * 100),
        currency: "INR",
        receipt,
        payment_capture: 1
    });
};

// Verifies the signature Razorpay's checkout returns to the client after
// payment, per Razorpay's documented HMAC-SHA256 scheme:
// signature = HMAC_SHA256(order_id + "|" + payment_id, key_secret)
export const verifyRazorpaySignature = ({ orderId, paymentId, signature }) => {
    const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(`${orderId}|${paymentId}`)
        .digest("hex");

    return expectedSignature === signature;
};

// Verifies the signature Razorpay sends on server-to-server webhook calls
// (different secret from the API key secret — the webhook secret you set
// in the Razorpay dashboard). This is what actually confirms payment when
// the customer closes the browser before the client-side verify call.
export const verifyRazorpayWebhookSignature = ({ rawBody, signature }) => {
    const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
        .update(rawBody)
        .digest("hex");

    return expectedSignature === signature;
};
