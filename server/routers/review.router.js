import express from "express";

import {
    addReview,
    getAllReviews,
    getProductReviews,
    updateReview,
    deleteReview
} from "../controllers/review.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();


// ================= Add Review =================

router.post(
    "/add",
    authMiddleware,
    addReview
);


// ================= Get All Reviews (Admin) =================

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    getAllReviews
);


// ================= Get Product Reviews =================

router.get(
    "/product/:productId",
    getProductReviews
);


// ================= Update Review =================

router.put(
    "/update/:id",
    authMiddleware,
    updateReview
);


// ================= Delete Review =================

router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteReview
);

export default router;