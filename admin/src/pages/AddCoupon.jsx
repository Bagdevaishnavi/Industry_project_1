import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const AddCoupon = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        code: "",
        discountType: "percent",
        value: "",
        minOrderValue: "",
        usageLimit: "",
        expiryDate: "",
        isActive: true

    });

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

            const res = await axiosInstance.post(

                "/coupon/add",

                formData

            );

            toast.success(res.data.message);

            navigate("/coupons");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to add coupon"

            );

        }

    };

    return (

        <div className="container-fluid py-4">

            <div className="card shadow border-0">

                <div className="card-header bg-dark text-white">

                    <h3 className="mb-0">

                        Add New Coupon

                    </h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Coupon Code

                                </label>

                                <input

                                    type="text"

                                    className="form-control"

                                    name="code"

                                    value={formData.code}

                                    onChange={handleChange}

                                    placeholder="SAVE20"

                                    required

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Discount Type

                                </label>

                                <select

                                    className="form-select"

                                    name="discountType"

                                    value={formData.discountType}

                                    onChange={handleChange}

                                >

                                    <option value="percent">

                                        Percentage (%)

                                    </option>

                                    <option value="flat">

                                        Flat (₹)

                                    </option>

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Discount Value

                                </label>

                                <input

                                    type="number"

                                    className="form-control"

                                    name="value"

                                    value={formData.value}

                                    onChange={handleChange}

                                    required

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Minimum Order Value

                                </label>

                                <input

                                    type="number"

                                    className="form-control"

                                    name="minOrderValue"

                                    value={formData.minOrderValue}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Usage Limit

                                </label>

                                <input

                                    type="number"

                                    className="form-control"

                                    name="usageLimit"

                                    value={formData.usageLimit}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Expiry Date

                                </label>

                                <input

                                    type="date"

                                    className="form-control"

                                    name="expiryDate"

                                    value={formData.expiryDate}

                                    onChange={handleChange}

                                    required

                                />

                            </div>                            <div className="col-md-6 mb-3">

                                <div className="form-check mt-4">

                                    <input

                                        type="checkbox"

                                        className="form-check-input"

                                        id="isActive"

                                        name="isActive"

                                        checked={formData.isActive}

                                        onChange={handleChange}

                                    />

                                    <label

                                        className="form-check-label"

                                        htmlFor="isActive"

                                    >

                                        Active Coupon

                                    </label>

                                </div>

                            </div>

                        </div>

                        <div className="mt-4">

                            <button

                                type="submit"

                                className="btn btn-success me-2"

                            >

                                Save Coupon

                            </button>

                            <button

                                type="button"

                                className="btn btn-secondary"

                                onClick={() => navigate("/coupons")}

                            >

                                Cancel

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default AddCoupon;