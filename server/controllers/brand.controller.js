import Brand from "../models/brand.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";

// ================= Add Brand =================

export const addBrand = asyncHandler(async (req, res) => {
    const { name, slug } = req.body;

    const exists = await Brand.findOne({ slug });
    if (exists) {
        throw new AppError("Brand already exists", 400);
    }

    const logo = req.file ? "/uploads/" + req.file.filename : "";

    const brand = await Brand.create({ name, slug, logo });

    return sendSuccess(res, 201, "Brand added successfully", { brand });
});

// ================= Get All Brands =================

export const getAllBrands = asyncHandler(async (req, res) => {
    const brands = await Brand.find().sort({ name: 1 });
    return sendSuccess(res, 200, "Brands fetched", { brands });
});

// ================= Update Brand =================

export const updateBrand = asyncHandler(async (req, res) => {
    const { name, slug, isActive } = req.body;

    const brand = await Brand.findById(req.params.id);
    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    brand.name = name || brand.name;
    brand.slug = slug || brand.slug;
    brand.isActive = isActive ?? brand.isActive;

    if (req.file) {
        brand.logo = "/uploads/" + req.file.filename;
    }

    await brand.save();

    return sendSuccess(res, 200, "Brand updated successfully", { brand });
});

// ================= Delete Brand =================

export const deleteBrand = asyncHandler(async (req, res) => {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    await Brand.findByIdAndDelete(req.params.id);

    return sendSuccess(res, 200, "Brand deleted successfully");
});
