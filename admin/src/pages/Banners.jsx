import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Banners = () => {

    const [banners, setBanners] = useState([]);

    const [search, setSearch] = useState("");

    const getBanners = async () => {

        try {

            const res = await axiosInstance.get("/banner");

            setBanners(res.data.banners);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load banners"

            );

        }

    };

    const deleteBanner = async (id) => {

        const confirmDelete = window.confirm(

            "Delete this banner?"

        );

        if (!confirmDelete) return;

        try {

            const res = await axiosInstance.delete(

                `/banner/delete/${id}`

            );

            toast.success(res.data.message);

            getBanners();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Delete failed"

            );

        }

    };

    useEffect(() => {

        getBanners();

    }, []);

    const filteredBanners = banners.filter((banner) =>

        banner.title

            ?.toLowerCase()

            .includes(search.toLowerCase())

    );

    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Banners

                </h2>

                <Link

                    to="/add-banner"

                    className="btn btn-primary"

                >

                    + Add Banner

                </Link>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row">

                        <div className="col-md-5">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search Banner..."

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

                                    <th>Image</th>

                                    <th>Title</th>

                                    <th>Description</th>

                                    <th>Position</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>                                {
                                    filteredBanners.length > 0 ?

                                        filteredBanners.map((banner) => (

                                            <tr key={banner._id}>

                                                <td>

                                                    <img
                                                        src={banner.image}
                                                        alt={banner.title}
                                                        width="100"
                                                        height="60"
                                                        style={{
                                                            objectFit: "cover",
                                                            borderRadius: "8px"
                                                        }}
                                                    />

                                                </td>

                                                <td>

                                                    {banner.title}

                                                </td>

                                                <td>

                                                    {banner.description}

                                                </td>

                                                <td>

                                                    {banner.position}

                                                </td>

                                                <td>

                                                    <span
                                                        className={`badge ${
                                                            banner.isActive
                                                                ? "bg-success"
                                                                : "bg-danger"
                                                        }`}
                                                    >

                                                        {
                                                            banner.isActive
                                                                ? "Active"
                                                                : "Inactive"
                                                        }

                                                    </span>

                                                </td>

                                                <td>

                                                    <Link
                                                        to={`/edit-banner/${banner._id}`}
                                                        className="btn btn-warning btn-sm me-2"
                                                    >

                                                        Edit

                                                    </Link>

                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => deleteBanner(banner._id)}
                                                    >

                                                        Delete

                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                        :                                    (

                                        <tr>

                                            <td
                                                colSpan="6"
                                                className="text-center py-4"
                                            >

                                                No Banners Found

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

export default Banners;