import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Reviews = () => {

    const [reviews, setReviews] = useState([]);

    const [search, setSearch] = useState("");

    const getReviews = async () => {

        try {

            const res = await axiosInstance.get("/review");

            setReviews(res.data.reviews);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load reviews"

            );

        }

    };

    const deleteReview = async (id) => {

        const confirmDelete = window.confirm(

            "Delete this review?"

        );

        if (!confirmDelete) return;

        try {

            const res = await axiosInstance.delete(

                `/review/delete/${id}`

            );

            toast.success(res.data.message);

            getReviews();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Delete failed"

            );

        }

    };

    useEffect(() => {

        getReviews();

    }, []);

    const filteredReviews = reviews.filter((review) => {

        const userName = review.user?.name || "";

        const productName = review.product?.title || "";

        return (

            userName

                .toLowerCase()

                .includes(search.toLowerCase())

            ||

            productName

                .toLowerCase()

                .includes(search.toLowerCase())

        );

    });    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Reviews

                </h2>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row">

                        <div className="col-md-5">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search User or Product..."

                                value={search}

                                onChange={(e) =>

                                    setSearch(e.target.value)

                                }

                            />

                        </div>

                    </div>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>User</th>

                                    <th>Product</th>

                                    <th>Rating</th>

                                    <th>Comment</th>

                                    <th>Status</th>

                                    <th>Date</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>                            {

                                filteredReviews.length > 0 ?

                                    filteredReviews.map((review) => (

                                        <tr key={review._id}>

                                            <td>

                                                {review.user?.name}

                                            </td>

                                            <td>

                                                {review.product?.title}

                                            </td>

                                            <td>

                                                <span className="badge bg-warning text-dark">

                                                    ⭐ {review.rating}/5

                                                </span>

                                            </td>

                                            <td>

                                                {review.comment}

                                            </td>

                                            <td>

                                                <span

                                                    className={`badge ${

                                                        review.isApproved

                                                            ? "bg-success"

                                                            : "bg-secondary"

                                                    }`}

                                                >

                                                    {

                                                        review.isApproved

                                                            ? "Approved"

                                                            : "Pending"

                                                    }

                                                </span>

                                            </td>

                                            <td>

                                                {

                                                    new Date(

                                                        review.createdAt

                                                    ).toLocaleDateString()

                                                }

                                            </td>

                                            <td>

                                                <button

                                                    className="btn btn-danger btn-sm"

                                                    onClick={() =>

                                                        deleteReview(review._id)

                                                    }

                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                    :

                                    (

                                        <tr>

                                            <td

                                                colSpan="7"

                                                className="text-center py-4"

                                            >

                                                No Reviews Found

                                            </td>

                                        </tr>

                                    )

                            }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Reviews;