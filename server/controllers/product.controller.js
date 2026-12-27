import Product from "../models/product.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";

// ================= Add Product =================

export const addProduct = asyncHandler(async (req, res) => {
    const {
        title,
        slug,
        description,
        brand,
        category,
        subCategory,
        price,
        discountPrice,
        stock,
        sku,
        specifications,
        warranty
    } = req.body;

    const existingProduct = await Product.findOne({ slug });

    if (existingProduct) {
        throw new AppError("Product already exists", 400);
    }

    let images = [];
    if (req.files && req.files.length > 0) {
        images = req.files.map((file) => "/uploads/" + file.filename);
    }

    const product = await Product.create({
        title,
        slug,
        description,
        brand,
        category,
        subCategory,
        price,
        discountPrice,
        stock,
        sku,
        specifications,
        warranty,
        images
    });

    return sendSuccess(res, 201, "Product added successfully", { product });
});

// ================= Get All Products =================
// Extended (additively — same route, same default behaviour for existing
// callers) with pagination, sorting, and price/rating filters, per the
// documented "Product Features" list:
//   GET /api/product?search=&category=&brand=&minPrice=&maxPrice=
//                    &rating=&sort=price_asc|price_desc|newest|rating
//                    &page=1&limit=12

export const getAllProducts = asyncHandler(async (req, res) => {
    const {
        search,
        category,
        brand,
        minPrice,
        maxPrice,
        rating,
        sort,
        page = 1,
        limit = 12
    } = req.query;

    const filter = { isActive: true };

    if (search && search.trim() !== "") {
        filter.$or = [
            { title: { $regex: search, $options: "i" } },
            { brand: { $regex: search, $options: "i" } }
        ];
    }

    if (category) filter.category = category;
    if (brand) filter.brand = { $regex: `^${brand}$`, $options: "i" };

    if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = Number(minPrice);
        if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (rating) filter.ratings = { $gte: Number(rating) };

    let sortOption = { createdAt: -1 }; // newest first, default
    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };
    if (sort === "rating") sortOption = { ratings: -1 };
    if (sort === "newest") sortOption = { createdAt: -1 };

    const pageNum = Math.max(Number(page) || 1, 1);
    const limitNum = Math.min(Math.max(Number(limit) || 12, 1), 100);
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
        Product.find(filter)
            .populate("category")
            .sort(sortOption)
            .skip(skip)
            .limit(limitNum),
        Product.countDocuments(filter)
    ]);

    return sendSuccess(res, 200, "Products fetched", {
        products,
        pagination: {
            total,
            page: pageNum,
            limit: limitNum,
            totalPages: Math.ceil(total / limitNum) || 1
        }
    });
});

// ================= Get Single Product =================

export const getProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id).populate("category");

    if (!product) {
        throw new AppError("Product not found", 404);
    }

    return sendSuccess(res, 200, "Product fetched", { product });
});

// ================= Update Product =================

export const updateProduct = asyncHandler(async (req, res) => {
    const {
        title,
        slug,
        description,
        brand,
        category,
        subCategory,
        price,
        discountPrice,
        stock,
        sku,
        specifications,
        warranty,
        isFeatured,
        isActive
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
        throw new AppError("Product not found", 404);
    }

    product.title = title || product.title;
    product.slug = slug || product.slug;
    product.description = description || product.description;
    product.brand = brand || product.brand;
    product.category = category || product.category;
    product.subCategory = subCategory || product.subCategory;
    product.price = price || product.price;
    product.discountPrice = discountPrice ?? product.discountPrice;
    product.stock = stock ?? product.stock;
    product.sku = sku || product.sku;
    product.specifications = specifications || product.specifications;
    product.warranty = warranty || product.warranty;
    product.isFeatured = isFeatured ?? product.isFeatured;
    product.isActive = isActive ?? product.isActive;

    if (req.files && req.files.length > 0) {
        product.images = req.files.map((file) => "/uploads/" + file.filename);
    }

    await product.save();

    return sendSuccess(res, 200, "Product updated successfully", { product });
});

// ================= Delete Product =================

export const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        throw new AppError("Product not found", 404);
    }

    await Product.findByIdAndDelete(req.params.id);

    return sendSuccess(res, 200, "Product deleted successfully");
});

// ================= Search Products (autosuggest) =================

export const searchProducts = asyncHandler(async (req, res) => {
    const keyword = req.query.keyword || "";

    const products = await Product.find({
        isActive: true,
        $or: [
            { title: { $regex: keyword, $options: "i" } },
            { brand: { $regex: keyword, $options: "i" } }
        ]
    })
        .populate("category")
        .limit(10);

    return sendSuccess(res, 200, "Search results", { products });
});

// ================= Filter Products =================

export const filterProducts = asyncHandler(async (req, res) => {
    const { category, brand } = req.query;

    const filter = { isActive: true };
    if (category) filter.category = category;
    if (brand) filter.brand = brand;

    const products = await Product.find(filter).populate("category");

    return sendSuccess(res, 200, "Filtered products", { products });
});

// ================= Featured Products =================

export const featuredProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({
        isFeatured: true,
        isActive: true
    }).populate("category");

    return sendSuccess(res, 200, "Featured products", { products });
});

// ================= Related Products =================

export const relatedProducts = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        throw new AppError("Product not found", 404);
    }

    const products = await Product.find({
        category: product.category,
        _id: { $ne: product._id },
        isActive: true
    })
        .limit(8)
        .populate("category");

    return sendSuccess(res, 200, "Related products", { products });
});
