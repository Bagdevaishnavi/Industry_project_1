import express from "express";
import "dotenv/config";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import router from "./routers/index.js";
import db from "./configs/db.js";
import { razorpayWebhook } from "./controllers/payment.controller.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";
import { apiLimiter } from "./middleware/rateLimiter.middleware.js";

const app = express();

const PORT = process.env.PORT || 8080;

// ===== Security headers =====
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

// ===== CORS =====
// Restricted to the configured client origins (not "*"), and credentials
// enabled so the httpOnly refresh-token cookie can be sent/received.
const allowedOrigins = (
    process.env.CLIENT_ORIGINS ||
    "http://localhost:5173,http://localhost:5174"
)
.split(",")
.map(origin => origin.trim());
app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

// ===== Razorpay webhook =====
// MUST be registered with express.raw() BEFORE express.json(), because
// webhook signature verification needs the exact raw request bytes —
// once express.json() parses the body, the original bytes are gone.
app.post(
    "/api/payment/webhook",
    express.raw({ type: "application/json" }),
    razorpayWebhook
);

app.use(express.json());
app.use(cookieParser());

// ===== General rate limiting =====
app.use("/api", apiLimiter);

app.use("/uploads", express.static("uploads"));

db();

app.get("/", (req, res) => {
    res.json({
        message: "Server is running!"
    });
});

app.use("/api", router);

// ===== 404 + global error handler (must be last) =====
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});
