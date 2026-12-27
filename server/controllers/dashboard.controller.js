import Product from "../models/product.model.js";
import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Category from "../models/category.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";

// Single canonical dashboard-stats endpoint.
// CLEANUP: this used to be duplicated almost verbatim in
// admin.controller.js (two endpoints computing overlapping numbers with
// slightly different fields). admin.router.js's "/dashboard" route now
// points at this same function instead of a second copy.

export const getDashboard = asyncHandler(async (req, res) => {
    const [totalProducts, totalUsers, totalOrders, totalCategories, revenueAgg, lowStockCount] =
        await Promise.all([
            Product.countDocuments(),
            User.countDocuments({ role: "user" }),
            Order.countDocuments(),
            Category.countDocuments(),
            Order.aggregate([
                { $match: { paymentStatus: "Paid" } },
                { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } }
            ]),
            Product.countDocuments({ stock: { $lte: 5 } })
        ]);

    return sendSuccess(res, 200, "Dashboard stats fetched", {
        totalProducts,
        totalUsers,
        totalOrders,
        totalCategories,
        totalRevenue: revenueAgg.length ? revenueAgg[0].totalRevenue : 0,
        lowStockCount
    });
});
