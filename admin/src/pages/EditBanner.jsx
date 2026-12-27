import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const EditBanner = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",
        description: "",
        link: "",
        position: 1,
        isActive: true

    });

    const [image, setImage] = useState(null);

    const getBanner = async () => {

        try {

            const res = await axiosInstance.get(`/banner/${id}`);

            setFormData({

                title: res.data.banner.title,
                description: res.data.banner.description,
                link: res.data.banner.link,
                position: res.data.banner.position,
                isActive: res.data.banner.isActive

            });

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load banner"

            );

        }

    };

    useEffect(() => {

        getBanner();

    }, []);

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({

            ...formData,

            [name]: type === "checkbox" ? checked : value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("link", formData.link);
            data.append("position", formData.position);
            data.append("isActive", formData.isActive);

            if (image) {

                data.append("image", image);

            }

            const res = await axiosInstance.put(

                `/banner/update/${id}`,
                data,
                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            toast.success(res.data.message);

            navigate("/banners");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Update failed"

            );

        }

    };

    return (

        <div className="container-fluid py-4">

            <div className="card shadow border-0">

                <div className="card-header bg-dark text-white">

                    <h3 className="mb-0">

                        Edit Banner

                    </h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Banner Title

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Banner Link

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="link"
                                    value={formData.link}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label className="form-label">

                                    Description

                                </label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Position

                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Change Banner Image

                                </label>

                                <input
                                    type="file"
                                    className="form-control"
                                    onChange={(e) =>
                                        setImage(e.target.files[0])
                                    }
                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <div className="form-check">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        name="isActive"
                                        checked={formData.isActive}
                                        onChange={handleChange}
                                    />

                                    <label className="form-check-label">

                                        Active Banner

                                    </label>

                                </div>

                            </div>                            <div className="col-12">

                                <button
                                    type="submit"
                                    className="btn btn-primary me-2"
                                >
                                    Update Banner
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => navigate("/banners")}
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default EditBanner;