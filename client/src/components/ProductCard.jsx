import React from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {

    const addToCart = async () => {

        try {

            const res = await axiosInstance.post("/cart/add", {
                productId: product._id,
                qty: 1
            });

            toast.success(res.data.message);

            window.dispatchEvent(new Event("cartUpdated"));

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };

    const addToWishlist = async () => {

        try {

            const res = await axiosInstance.post("/wishlist/add", {
                productId: product._id
            });

            toast.success(res.data.message);

            window.dispatchEvent(new Event("wishlistUpdated"));

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };

    return (

        <div
            className="card shadow-sm h-100"
            style={{
                border: "none",
                borderRadius: "15px",
                overflow: "hidden",
                transition: "0.3s",
                minHeight: "430px"
            }}
        >

            <Link
                to={`/product/${product._id}`}
                style={{
                    textDecoration: "none",
                    color: "#000"
                }}
            >

                <div
                    style={{
                        position: "relative",
                        background: "#fff"
                    }}
                >

                    {/* Rating */}

                    <span
                        style={{
                            position: "absolute",
                            top: "10px",
                            left: "10px",
                            background: "#2e7d32",
                            color: "#fff",
                            padding: "5px 10px",
                            borderRadius: "6px",
                            fontWeight: "600",
                            fontSize: "13px",
                            zIndex: 10
                        }}
                    >
                        ⭐ {product.ratings || 0}
                    </span>

                    {/* Image */}

                    <img
                        src={
                            product.images?.length > 0
                                ? `http://localhost:8080${product.images[0]}`
                                : "https://placehold.co/300x300?text=No+Image"
                        }
                        alt={product.title}
                        className="card-img-top"
                        style={{
                            height: "180px",
                            objectFit: "contain",
                            padding: "15px"
                        }}
                    />

                </div>

            </Link>

            <div
                className="card-body d-flex flex-column"
                style={{
                    padding: "15px"
                }}
            >

                {/* Title */}

                <h5
                    style={{
                        fontWeight: "600",
                        fontSize: "22px",
                        marginBottom: "5px",
                        minHeight: "35px"
                    }}
                >
                    {product.title}
                </h5>

                {/* Price */}

                <div
                    style={{
                        marginBottom: "8px"
                    }}
                >

                    {

                        product.discountPrice > 0 ?

                            <>

                                <span
                                    style={{
                                        fontSize: "18px",
                                        fontWeight: "700",
                                        color: "#000"
                                    }}
                                >
                                    ₹{product.discountPrice}
                                </span>

                                <span
                                    className="text-decoration-line-through text-muted ms-2"
                                    style={{
                                        fontSize: "15px"
                                    }}
                                >
                                    ₹{product.price}
                                </span>

                            </>

                            :

                            <span
                                style={{
                                    fontSize: "18px",
                                    fontWeight: "700",
                                    color: "#000"
                                }}
                            >
                                ₹{product.price}
                            </span>

                    }

                </div>

                {/* Description */}

                <p
                    className="text-muted"
                    style={{
                        fontSize: "14px",
                        lineHeight: "22px",
                        marginBottom: "8px",
                        minHeight: "45px",
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical"
                    }}
                >
                    {product.description}
                </p>

                {/* Category */}

                <small
                    className="text-secondary"
                    style={{
                        marginBottom: "15px",
                        fontSize: "14px"
                    }}
                >
                    Category : {product.category?.name || product.category}
                </small>

                {/* Buttons */}

                <button
                    className="btn mt-auto"
                    onClick={addToCart}
                    style={{
                        background: "#111",
                        color: "#fff",
                        fontWeight: "600",
                        borderRadius: "8px"
                    }}
                >
                    Add To Cart
                </button>

                <button
                    className="btn btn-outline-dark mt-2"
                    onClick={addToWishlist}
                    style={{
                        fontWeight: "600",
                        borderRadius: "8px"
                    }}
                >
                    Add To Wishlist
                </button>

            </div>

        </div>

    );

};

export default ProductCard;