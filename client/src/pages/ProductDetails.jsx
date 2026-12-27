import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const ProductDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] = useState(null);

    const [relatedProducts, setRelatedProducts] = useState([]);

    const [reviews, setReviews] = useState([]);

    const [rating, setRating] = useState(5);

    const [comment, setComment] = useState("");

    const getProduct = async () => {

        try {

            const res = await axiosInstance.get(`/product/${id}`);

            setProduct(res.data.data.product);

            getReviews(res.data.data.product._id);

            getRelatedProducts(

                typeof res.data.data.product.category === "object"
                    ? res.data.data.product.category._id
                    : res.data.data.product.category,

                res.data.data.product._id

            );

        }

        catch (error) {

            console.log(error);

            toast.error("Product not found");

        }

    };

    const getReviews = async (productId) => {

        try {

            const res = await axiosInstance.get(`/review/product/${productId}`);

            setReviews(res.data.reviews);

        }

        catch (error) {

            console.log(error);

        }

    };

    const submitReview = async () => {

        try {

            const res = await axiosInstance.post("/review/add", {

                productId: product._id,

                rating,

                comment

            });

            toast.success(res.data.message);

            setRating(5);

            setComment("");

            getReviews(product._id);

            getProduct();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Something went wrong"

            );

        }

    };

    const getRelatedProducts = async (categoryId, productId) => {

        try {

            const res = await axiosInstance.get("/product");

            const filtered = res.data.data.products.filter((item) => {

                const itemCategory =

                    typeof item.category === "object"

                        ? item.category?._id

                        : item.category;

                return (

                    itemCategory === categoryId &&

                    item._id !== productId

                );

            });

            setRelatedProducts(filtered);

        }

        catch (error) {

            console.log(error);

        }

    };

    const addToCart = async () => {

        try {

            const res = await axiosInstance.post("/cart/add", {

                productId: product._id,

                qty: 1

            });

            window.dispatchEvent(new Event("cartUpdated"));

            toast.success(res.data.message);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Something went wrong"

            );

        }

    };

    const buyNow = () => {

        if (!product) {

            return toast.error("Product not found");

        }

        navigate("/checkout", {

            state: {

                product,

                qty: 1

            }

        });

    };

    useEffect(() => {

        if (id) {

            getProduct();

        }

    }, [id]);

    if (!product) {

        return (

            <div className="container text-center my-5">

                <h4>Loading...</h4>

            </div>

        );

    }

    return (<div className="container my-5">

        <div className="row">

            <div className="col-md-5">

                <img
                    src={
                        product.images?.length > 0
                            ? `http://localhost:8080${product.images[0]}`
                            : "https://placehold.co/500x500?text=No+Image"
                    }
                    alt={product.title}
                    className="img-fluid border rounded"
                    style={{
                        height: "500px",
                        width: "100%",
                        objectFit: "contain"
                    }}
                />

            </div>

            <div className="col-md-7">

                <h2>{product.title}</h2>

                <h5 className="text-success">
                    Brand : {product.brand}
                </h5>

                <p className="mt-3">
                    {product.description}
                </p>

                <h3 className="text-danger">
                    ₹{
                        product.discountPrice > 0
                            ? product.discountPrice
                            : product.price
                    }
                </h3>

                {
                    product.discountPrice > 0 && (
                        <h5 className="text-muted text-decoration-line-through">
                            ₹{product.price}
                        </h5>
                    )
                }

                <p>⭐ {product.ratings}</p>

                {
                    product.stock > 0 ?

                        <p className="text-success fw-bold">
                            In Stock : {product.stock}
                        </p>

                        :

                        <p className="text-danger fw-bold">
                            Out Of Stock
                        </p>
                }

                <p>Warranty : {product.warranty}</p>

                <div className="d-flex gap-3 mt-4">

                    {
                        product.stock > 0 ?

                            <>

                                <button
                                    className="btn btn-warning px-5"
                                    onClick={addToCart}
                                >
                                    Add To Cart
                                </button>

                                <button
                                    className="btn btn-success px-5"
                                    onClick={buyNow}
                                >
                                    Buy Now
                                </button>

                            </>

                            :

                            <button
                                className="btn btn-danger px-5"
                                disabled
                            >
                                Out Of Stock
                            </button>
                    }

                </div>

            </div>

        </div>

        <hr className="my-5" />

        <div className="row">

            <div className="col-md-8">

                <h3 className="fw-bold mb-3">
                    Customer Reviews
                </h3>

                {
                    reviews.length > 0 ?

                        reviews.map((review) => (

                            <div
                                key={review._id}
                                className="border rounded p-3 mb-3"
                            >

                                <h6 className="fw-bold">
                                    {review.user?.name}
                                </h6>

                                <p>⭐ {review.rating}/5</p>

                                <p>{review.comment}</p>

                            </div>

                        ))

                        :

                        <p>No Reviews Yet</p>
                }

                <hr />

                <h4 className="fw-bold">
                    Write a Review
                </h4>

                <div className="mb-3">

                    <label className="form-label">
                        Rating
                    </label>

                    <select
                        className="form-select"
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                    >

                        <option value={5}>5 ⭐</option>
                        <option value={4}>4 ⭐</option>
                        <option value={3}>3 ⭐</option>
                        <option value={2}>2 ⭐</option>
                        <option value={1}>1 ⭐</option>

                    </select>

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Comment
                    </label>

                    <textarea
                        className="form-control"
                        rows="4"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />

                </div>

                <button
                    className="btn btn-primary"
                    onClick={submitReview}
                >
                    Submit Review
                </button>

            </div>

        </div>

        <hr className="my-5" />

        <h3 className="fw-bold mb-4">
            Related Products
        </h3>

        <div className="row">

            {
                relatedProducts.length > 0 ?

                    relatedProducts.map((item) => (

                        <div
                            className="col-lg-3 col-md-4 col-sm-6 mb-4"
                            key={item._id}
                        >

                            <div className="card h-100 shadow-sm">

                                <Link
                                    to={`/product/${item._id}`}
                                    style={{
                                        textDecoration: "none",
                                        color: "black"
                                    }}
                                >

                                    <img
                                        src={
                                            item.images?.length > 0
                                                ? `http://localhost:8080${item.images[0]}`
                                                : "https://placehold.co/300x300?text=No+Image"
                                        }
                                        alt={item.title}
                                        className="card-img-top"
                                        style={{
                                            height: "220px",
                                            objectFit: "contain",
                                            padding: "10px"
                                        }}
                                    />

                                    <div className="card-body">

                                        <h6 className="fw-bold">
                                            {item.title}
                                        </h6>

                                        <h5 className="text-danger">
                                            ₹{
                                                item.discountPrice > 0
                                                    ? item.discountPrice
                                                    : item.price
                                            }
                                        </h5>

                                        <p>
                                            ⭐ {item.ratings}
                                        </p>

                                    </div>

                                </Link>

                            </div>

                        </div>

                    ))

                    :

                    <div className="text-center">

                        <h5>No Related Products Found</h5>

                    </div>
            }

        </div>

    </div>

    );

};

export default ProductDetails;