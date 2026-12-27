import Coupon from "../models/coupon.model.js";


// ================= Add Coupon =================

export const addCoupon = async (req, res) => {

    try {

        const {

            code,
            discountType,
            value,
            minOrderValue,
            expiryDate,
            usageLimit

        } = req.body;

        const exists = await Coupon.findOne({

            code: code.toUpperCase()

        });

        if (exists) {

            return res.status(400).json({

                success: false,
                message: "Coupon already exists"

            });

        }

        const coupon = await Coupon.create({

            code: code.toUpperCase(),
            discountType,
            value,
            minOrderValue,
            expiryDate,
            usageLimit

        });

        res.status(201).json({

            success: true,
            message: "Coupon Added Successfully",
            coupon

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get All Coupons =================

export const getCoupons = async (req, res) => {

    try {

        const coupons = await Coupon.find()

            .sort({

                createdAt: -1

            });

        res.status(200).json({

            success: true,
            coupons

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};// ================= Apply Coupon =================

export const applyCoupon = async (req, res) => {

    try {

        const {

            code,
            amount

        } = req.body;

        const coupon = await Coupon.findOne({

            code: code.toUpperCase(),
            isActive: true

        });

        if (!coupon) {

            return res.status(404).json({

                success: false,
                message: "Invalid Coupon"

            });

        }

        if (coupon.expiryDate < new Date()) {

            return res.status(400).json({

                success: false,
                message: "Coupon Expired"

            });

        }

        if (coupon.usedCount >= coupon.usageLimit) {

            return res.status(400).json({

                success: false,
                message: "Coupon Usage Limit Reached"

            });

        }

        if (amount < coupon.minOrderValue) {

            return res.status(400).json({

                success: false,
                message: `Minimum order value is ₹${coupon.minOrderValue}`

            });

        }

        let discountAmount = 0;

        if (coupon.discountType === "percent") {

            discountAmount = (amount * coupon.value) / 100;

        }

        else {

            discountAmount = coupon.value;

        }

        const finalAmount = amount - discountAmount;

        res.status(200).json({

            success: true,

            coupon,

            discountAmount,

            finalAmount

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ================= Delete Coupon =================

export const deleteCoupon = async (req, res) => {

    try {

        const coupon = await Coupon.findById(req.params.id);

        if (!coupon) {

            return res.status(404).json({

                success: false,

                message: "Coupon not found"

            });

        }

        await Coupon.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,

            message: "Coupon Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};