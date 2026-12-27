import User from "../models/user.model.js";
import Product from "../models/product.model.js";
import Order from "../models/order.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";

// NOTE: dashboard stats live in dashboard.controller.js (getDashboard) —
// removed the duplicate copy that used to live here.

// ================= Get All Users =================

export const getUsers = asyncHandler(async (req, res) => {
    const users = await User.find().select("-password");
    return sendSuccess(res, 200, "Users fetched", { users });
});

// ================= Get All Orders =================

export const getOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 });

    return sendSuccess(res, 200, "Orders fetched", { orders });
});

// ================= Low Stock Products =================

export const lowStockProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({ stock: { $lte: 5 } });
    return sendSuccess(res, 200, "Low stock products fetched", { products });
});

// ================= Block / Unblock User =================
// Added: the documented "User Management: view/block/unblock customers"
// feature — previously only a hard delete existed.

export const toggleBlockUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    if (user.role === "admin") {
        throw new AppError("Cannot block an admin account", 400);
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    return sendSuccess(res, 200, `User ${user.isBlocked ? "blocked" : "unblocked"} successfully`, { user });
});

// ================= Delete User =================

export const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    await User.findByIdAndDelete(req.params.id);

    return sendSuccess(res, 200, "User deleted successfully");
});
