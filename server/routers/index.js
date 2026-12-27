import express from "express";
import authRouter from "./auth.router.js";
import adminRouter from "./admin.router.js";
import dashboardRouter from "./dashboard.router.js";
import categoryRouter from "./category.router.js";
import productRouter from "./product.router.js";
import cartRouter from "./cart.router.js";
import wishlistRouter from "./wishlist.router.js";
import orderRouter from "./order.router.js";
import paymentRouter from "./payment.router.js";
import couponRouter from "./coupon.router.js";
import bannerRouter from "./banner.router.js";
import reviewRouter from "./review.router.js";
import brandRouter from "./brand.router.js";

const router = express.Router();

// Authentication
router.use("/auth", authRouter);

// Admin
router.use("/admin", adminRouter);

// Dashboard
router.use("/dashboard", dashboardRouter);

// Category
router.use("/category", categoryRouter);

// Product
router.use("/product", productRouter);

// Cart
router.use("/cart", cartRouter);

// Wishlist
router.use("/wishlist", wishlistRouter);

// Order
router.use("/order", orderRouter);

// Payment
router.use("/payment", paymentRouter);

// Coupon
router.use("/coupon", couponRouter);

// Banner
router.use("/banner", bannerRouter);

// Review
router.use("/review", reviewRouter);

// Brand
router.use("/brand", brandRouter);

export default router;